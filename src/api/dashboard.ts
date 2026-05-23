import { dashboardMock } from "../mocks/dashboard.mocks"; 
 
export async function getDashboardSummary() { 
 
    // Simula un tiempo de carga como si consultara una API real 
    await new Promise((resolve) => 
        setTimeout(resolve, 1000) 
    ); 
 
    return dashboardMock; 
} 