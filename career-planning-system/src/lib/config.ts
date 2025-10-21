export const config = {
  app: {
    name: process.env.NEXT_PUBLIC_SCHOOL_NAME || '大余中学',
    code: process.env.NEXT_PUBLIC_SCHOOL_CODE || 'DYMS',
    url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  },
  supabase: {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL!,
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY!,
  },
  neo4j: {
    uri: process.env.NEO4J_URI || 'bolt://localhost:7687',
    username: process.env.NEO4J_USERNAME || 'neo4j',
    password: process.env.NEO4J_PASSWORD!,
  },
  ai: {
    openai: {
      apiKey: process.env.OPENAI_API_KEY!,
    },
    tongyi: {
      apiKey: process.env.TONGYI_API_KEY!,
    },
    wenxin: {
      apiKey: process.env.WENXIN_API_KEY!,
    },
    zhipu: {
      apiKey: process.env.ZHIPU_API_KEY!,
    },
  },
} as const;