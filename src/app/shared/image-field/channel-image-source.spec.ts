import { channelImageRequest, imageS3Uri, normalizeAiImageSources } from './channel-image-source';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { AiAssistantService } from '../../features/ai-assistant/ai-assistant.service';
import { AuthSession } from '../../core/auth/auth-session.service';

describe('shared channel image request policy', () => {
  const uri = 's3://generated-assets/channel.png';
  for (const channel of ['campaign', 'event', 'raffle', 'auction', 'class', 'store']) {
    const field = channel === 'campaign' || channel === 'store' ? 'image' : 'base64_image';
    it(channel + ' keeps generated storage identity separate from its preview', () => {
      const request = channelImageRequest(
        { generatedImage: { S3Uri: uri }, savedImageUrl: 'https://preview.example/image.png' },
        field,
      );
      expect(request.image_uri).toBe(uri);
      expect(request[field]).toBeUndefined();
      expect(request.image_url).toBeUndefined();
    });
    it(channel + ' sends local bytes and supersedes the older generated image', () => {
      const request = channelImageRequest(
        {
          localImage: 'data:image/png;base64,aW1hZ2U=',
          generatedImage: uri,
          savedImageUrl: 'https://preview.example/image.png',
        },
        field,
      );
      expect(request[field]).toBe('aW1hZ2U=');
      expect(request.image_uri).toBeUndefined();
      expect(request.image_url).toBeUndefined();
    });
    it(channel + ' cannot restore a deleted image from its old URI', () => {
      const request = channelImageRequest(
        { localImage: 'aW1hZ2U=', generatedImage: uri, deleted: true },
        field,
      );
      expect(request[field]).toBeUndefined();
      expect(request.image_uri).toBeUndefined();
    });
  }
  it('preserves existing hosted images without treating a URL as uploaded bytes', () => {
    expect(
      channelImageRequest({ savedImageUrl: 'https://saved.example/image.png' }).image_url,
    ).toBe('https://saved.example/image.png');
    expect(
      channelImageRequest({ localImage: 'https://saved.example/image.png' }).base64_image,
    ).toBeUndefined();
    expect(imageS3Uri({ image_uri: 'https://preview.example/image.png' })).toBe('');
    expect(channelImageRequest({}, 'base64_image', null).base64_image).toBeNull();
  });
  it('normalizes nested generated assets without changing preview state or dates', () => {
    const date = new Date('2030-01-01T00:00:00Z');
    const source = {
      parameters: {
        S3Uri: uri,
        image_url: 'https://preview.example/image.png',
        date,
        prizes: [{ image_uri: uri }],
        tickets: [{ price: 12 }],
      },
    };
    const request = normalizeAiImageSources(source);
    expect((request.parameters as Record<string, unknown>)['image_uri']).toBe(uri);
    expect(request.parameters.image_url).toBeUndefined();
    expect(request.parameters.prizes[0].image_uri).toBe(uri);
    expect(request.parameters.date).toBe(date);
    expect(request.parameters.tickets[0].price).toBe(12);
    expect(source.parameters.image_url).toContain('preview.example');
    expect(normalizeAiImageSources({ image: 'data:image/png;base64,aW1hZ2U=' }).image).toBe(
      'aW1hZ2U=',
    );
    expect(normalizeAiImageSources({ S3Uri: uri, delete_image: true })).not.toHaveProperty('S3Uri');
  });
});

describe('AI channel request boundary', () => {
  it('sends generated S3 locations through the actual shared AI service', () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    TestBed.inject(AiAssistantService)
      .createSession(
        { accountType: 'organization', accountId: 'org', organizationId: 'org' } as AuthSession,
        {
          action_type: 'publish_event',
          parameters: {
            S3Uri: 's3://generated-assets/event.png',
            image_url: 'https://preview.example/event.png',
          },
        },
      )
      .subscribe();
    const request = http.expectOne((r) => r.url.endsWith('/organization/org/chats'));
    expect(request.request.body.parameters.image_uri).toBe('s3://generated-assets/event.png');
    expect(request.request.body.parameters.image_url).toBeUndefined();
    request.flush({});
    http.verify();
  });
});
