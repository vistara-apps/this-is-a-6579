export const mockDeployments = [
  {
    deploymentId: "dep-001",
    projectId: "my-nextjs-app",
    commitHash: "a1b2c3d4e5f6789",
    status: "success",
    startTime: "2024-01-15T10:30:00Z",
    endTime: "2024-01-15T10:32:15Z",
    platform: "Vercel",
    logsUrl: "https://vercel.com/logs/dep-001"
  },
  {
    deploymentId: "dep-002",
    projectId: "react-dashboard",
    commitHash: "b2c3d4e5f6789a1",
    status: "failed",
    startTime: "2024-01-15T10:25:00Z",
    endTime: "2024-01-15T10:26:45Z",
    platform: "Netlify",
    logsUrl: "https://netlify.com/logs/dep-002",
    errorDetails: `Build failed with exit code 1

npm ERR! code ELIFECYCLE
npm ERR! errno 1
npm ERR! react-dashboard@0.1.0 build: 'react-scripts build'
npm ERR! Exit status 1
npm ERR! Failed at the react-dashboard@0.1.0 build script.

Error: Module not found: Error: Can't resolve './components/MissingComponent' in '/src/pages'
    at /node_modules/webpack/lib/Compilation.js:925:10
    at /node_modules/webpack/lib/NormalModuleFactory.js:401:22

Build step 'npm run build' failed with exit code 1`
  },
  {
    deploymentId: "dep-003",
    projectId: "api-service",
    commitHash: "c3d4e5f6789a1b2",
    status: "in-progress",
    startTime: "2024-01-15T10:35:00Z",
    platform: "Heroku",
    logsUrl: "https://heroku.com/logs/dep-003"
  },
  {
    deploymentId: "dep-004",
    projectId: "marketing-site",
    commitHash: "d4e5f6789a1b2c3",
    status: "success",
    startTime: "2024-01-15T10:20:00Z",
    endTime: "2024-01-15T10:21:30Z",
    platform: "Vercel",
    logsUrl: "https://vercel.com/logs/dep-004"
  },
  {
    deploymentId: "dep-005",
    projectId: "blog-cms",
    commitHash: "e5f6789a1b2c3d4",
    status: "failed",
    startTime: "2024-01-15T10:15:00Z",
    endTime: "2024-01-15T10:17:20Z",
    platform: "Netlify",
    logsUrl: "https://netlify.com/logs/dep-005",
    errorDetails: `Environment variable DATABASE_URL is not defined

TypeError: Cannot read property 'connection' of undefined
    at Object.initializeDatabase (/src/lib/database.js:15:12)
    at Object.build (/src/pages/api/posts.js:8:5)
    
Build failed: Missing required environment variables`
  },
  {
    deploymentId: "dep-006",
    projectId: "e-commerce-app",
    commitHash: "f6789a1b2c3d4e5",
    status: "pending",
    startTime: "2024-01-15T10:40:00Z",
    platform: "Vercel",
    logsUrl: "https://vercel.com/logs/dep-006"
  }
]

export const mockIntegrations = [
  {
    id: "int-001",
    type: "vercel",
    status: "connected",
    projectCount: 5,
    credentials: "***************",
    projectIds: ["my-nextjs-app", "marketing-site", "e-commerce-app"]
  },
  {
    id: "int-002",
    type: "netlify",
    status: "connected",
    projectCount: 3,
    credentials: "***************",
    projectIds: ["react-dashboard", "blog-cms"]
  },
  {
    id: "int-003",
    type: "github",
    status: "connected",
    projectCount: 8,
    credentials: "***************",
    projectIds: []
  },
  {
    id: "int-004",
    type: "slack",
    status: "connected",
    projectCount: 1,
    credentials: "***************",
    projectIds: []
  }
]