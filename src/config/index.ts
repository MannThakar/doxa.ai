const config = Object.freeze({
  DATABASE_URL: Bun.env.DATABASE_URL,
  JWT_SECRET: Bun.env.JWT_SECRET,
  EXPIRES_IN: Bun.env.EXPIRES_IN,
});

export default config;
