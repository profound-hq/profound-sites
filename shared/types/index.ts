export interface IMenuObject {
  path: string;
  label: string;
  icon?: string;
  children?: IMenuObject[];
}
