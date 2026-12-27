declare module 'virtual:journal' {
  const catalog: import('astro/zod').z.infer<typeof import('../../scripts/admin/database.mjs').catalogSchema>;
  export default catalog;
}
