import type { FC, ReactNode } from "react";
import overlay from "../../../../assets/overlay.png";
import { PublicFooter } from "../../organism";
import { PublicHeader } from "../../organism/public-header";

export const PublicTemplate: FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <div
      style={{
        minHeight: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundImage: `url(${overlay})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
      }}
    >
      <PublicHeader />
      {children}
      <PublicFooter />
    </div>
  );
};
