"use client";

import React from "react";
import { MadeWithDyad } from "./made-with-dyad";

const Footer = () => {
  return (
    <footer className="border-t bg-background py-6">
      <div className="container text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Skincare Store. All rights reserved.
      </div>
      <MadeWithDyad />
    </footer>
  );
};

export default Footer;