// Module-owned routes; public URL prefix is mounted in app.routes.ts.
export const routes = [
    {
        path: 'eincheck',
        loadComponent: () => import('./ein-check.component').then((module) => module.EinCheckComponent),
        title: 'Verify EIN | GiveAnywhere',
    },
    {
        path: 'emailverification',
        loadComponent: () => import('./email-verification.component').then((module) => module.EmailVerificationComponent),
        title: 'Email Verification | GiveAnywhere',
    },
    {
        path: 'login',
        loadComponent: () => import('./login.page').then((m) => m.LoginPage),
        title: 'Login | GiveAnywhere',
    },
    {
        path: 'forgotpassword',
        loadComponent: () => import('./account-recovery.page').then((m) => m.AccountRecoveryPage),
        title: 'Forgot Password | GiveAnywhere',
        data: { recoveryMode: 'password' },
    },
    {
        path: 'forgotusername',
        loadComponent: () => import('./account-recovery.page').then((m) => m.AccountRecoveryPage),
        title: 'Forgot Username | GiveAnywhere',
        data: { recoveryMode: 'username' },
    },
    {
        path: 'updatepassword',
        loadComponent: () => import('./account-recovery.page').then((m) => m.AccountRecoveryPage),
        title: 'Update Password | GiveAnywhere',
        data: { recoveryMode: 'reset' },
    },
];
