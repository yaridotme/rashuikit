// Asset imports resolved by Vite in the apps that use this package.
declare module "*.css";
declare module "*.svg" {
  const url: string;
  export default url;
}
