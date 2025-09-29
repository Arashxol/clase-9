declare module "aframe-react" {
  import * as React from "react";

  export interface EntityProps extends React.HTMLAttributes<HTMLElement> {
    primitive?: string;
    [key: string]: any;
  }

  export const Scene: React.FC<React.HTMLAttributes<HTMLElement>>;
  export const Entity: React.FC<EntityProps>;
}