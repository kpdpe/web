export const routes = [
    {
        path: 'individualsolution',
        loadComponent: () => import('./newui-individual-solution/newui-individual-solution.component').then((component) => component.NewuiIndividualSolutionComponent),
    },
];
