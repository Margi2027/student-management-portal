const API_BASE_URL = "http://localhost:8000";

export async function checkBackendHealth() {
    const response = await fetch(`${API_BASE_URL}/health`);

    if (!response.ok) {
        throw new Error("Backend API request failed");
    }

    return response.json();
}

export async function getDashboardData() {
    const response = await fetch(`${API_BASE_URL}/api/dashboard`);

    if (!response.ok) {
        throw new Error("Unable to fetch dashboard data");
    }

    return response.json();
}
