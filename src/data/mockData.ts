import { Project } from '@/types/config';

export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'user-api',
    description: 'User authentication and management service',
    environments: [
      {
        id: 'dev-1',
        name: 'dev',
        displayName: 'Development',
        status: 'synced',
        lastSync: '2024-01-15T10:30:00Z',
        variables: [
          {
            id: '1',
            key: 'DB_HOST',
            value: 'localhost',
            isSecret: false,
            description: 'Database host address',
            lastModified: '2024-01-15T10:30:00Z',
            modifiedBy: 'john.doe@company.com'
          },
          {
            id: '2',
            key: 'JWT_SECRET',
            value: 'dev-secret-key-12345',
            isSecret: true,
            description: 'JWT token encryption key',
            lastModified: '2024-01-14T15:20:00Z',
            modifiedBy: 'jane.smith@company.com'
          },
          {
            id: '3',
            key: 'REDIS_URL',
            value: 'redis://localhost:6379',
            isSecret: false,
            description: 'Redis cache server URL',
            lastModified: '2024-01-13T09:15:00Z',
            modifiedBy: 'john.doe@company.com'
          },
          {
            id: '4',
            key: 'API_PORT',
            value: '3001',
            isSecret: false,
            description: 'API server port',
            lastModified: '2024-01-12T14:45:00Z',
            modifiedBy: 'mike.wilson@company.com'
          }
        ]
      },
      {
        id: 'prod-1',
        name: 'prod',
        displayName: 'Production',
        status: 'synced',
        lastSync: '2024-01-15T09:00:00Z',
        variables: [
          {
            id: '5',
            key: 'DB_HOST',
            value: 'prod-db.cluster.amazonaws.com',
            isSecret: false,
            description: 'Production database host',
            lastModified: '2024-01-15T09:00:00Z',
            modifiedBy: 'ops.team@company.com'
          },
          {
            id: '6',
            key: 'JWT_SECRET',
            value: '***HIDDEN***',
            isSecret: true,
            description: 'JWT token encryption key',
            lastModified: '2024-01-10T16:30:00Z',
            modifiedBy: 'security.team@company.com'
          },
          {
            id: '7',
            key: 'REDIS_URL',
            value: 'redis://prod-cache.cluster.amazonaws.com:6379',
            isSecret: false,
            description: 'Production Redis cluster URL',
            lastModified: '2024-01-08T11:20:00Z',
            modifiedBy: 'ops.team@company.com'
          },
          {
            id: '8',
            key: 'API_PORT',
            value: '8080',
            isSecret: false,
            description: 'Production API server port',
            lastModified: '2024-01-05T13:10:00Z',
            modifiedBy: 'ops.team@company.com'
          }
        ]
      }
    ]
  },
  {
    id: '2',
    name: 'payment-api',
    description: 'Payment processing and billing service',
    environments: [
      {
        id: 'dev-2',
        name: 'dev',
        displayName: 'Development',
        status: 'pending',
        variables: [
          {
            id: '9',
            key: 'STRIPE_SECRET_KEY',
            value: 'sk_test_123456789',
            isSecret: true,
            description: 'Stripe test secret key',
            lastModified: '2024-01-14T16:45:00Z',
            modifiedBy: 'payment.team@company.com'
          },
          {
            id: '10',
            key: 'WEBHOOK_SECRET',
            value: 'whsec_test_987654321',
            isSecret: true,
            description: 'Stripe webhook secret',
            lastModified: '2024-01-14T16:45:00Z',
            modifiedBy: 'payment.team@company.com'
          },
          {
            id: '11',
            key: 'DB_CONNECTION_POOL_SIZE',
            value: '10',
            isSecret: false,
            description: 'Database connection pool size',
            lastModified: '2024-01-13T12:30:00Z',
            modifiedBy: 'john.doe@company.com'
          }
        ]
      },
      {
        id: 'prod-2',
        name: 'prod',
        displayName: 'Production',
        status: 'synced',
        lastSync: '2024-01-14T20:15:00Z',
        variables: [
          {
            id: '12',
            key: 'STRIPE_SECRET_KEY',
            value: '***HIDDEN***',
            isSecret: true,
            description: 'Stripe production secret key',
            lastModified: '2024-01-10T10:00:00Z',
            modifiedBy: 'security.team@company.com'
          },
          {
            id: '13',
            key: 'WEBHOOK_SECRET',
            value: '***HIDDEN***',
            isSecret: true,
            description: 'Stripe production webhook secret',
            lastModified: '2024-01-10T10:00:00Z',
            modifiedBy: 'security.team@company.com'
          },
          {
            id: '14',
            key: 'DB_CONNECTION_POOL_SIZE',
            value: '50',
            isSecret: false,
            description: 'Production database connection pool size',
            lastModified: '2024-01-08T14:20:00Z',
            modifiedBy: 'ops.team@company.com'
          }
        ]
      }
    ]
  },
  {
    id: '3',
    name: 'notification-service',
    description: 'Email and push notification service',
    environments: [
      {
        id: 'dev-3',
        name: 'dev',
        displayName: 'Development',
        status: 'error',
        variables: [
          {
            id: '15',
            key: 'SENDGRID_API_KEY',
            value: 'SG.test.key.123',
            isSecret: true,
            description: 'SendGrid API key for email notifications',
            lastModified: '2024-01-15T08:30:00Z',
            modifiedBy: 'notification.team@company.com'
          },
          {
            id: '16',
            key: 'FIREBASE_PROJECT_ID',
            value: 'myapp-dev-notifications',
            isSecret: false,
            description: 'Firebase project ID for push notifications',
            lastModified: '2024-01-12T16:00:00Z',
            modifiedBy: 'mobile.team@company.com'
          }
        ]
      },
      {
        id: 'prod-3',
        name: 'prod',
        displayName: 'Production',
        status: 'synced',
        lastSync: '2024-01-15T07:45:00Z',
        variables: [
          {
            id: '17',
            key: 'SENDGRID_API_KEY',
            value: '***HIDDEN***',
            isSecret: true,
            description: 'SendGrid production API key',
            lastModified: '2024-01-09T09:15:00Z',
            modifiedBy: 'security.team@company.com'
          },
          {
            id: '18',
            key: 'FIREBASE_PROJECT_ID',
            value: 'myapp-prod-notifications',
            isSecret: false,
            description: 'Firebase production project ID',
            lastModified: '2024-01-08T11:30:00Z',
            modifiedBy: 'ops.team@company.com'
          }
        ]
      }
    ]
  }
];