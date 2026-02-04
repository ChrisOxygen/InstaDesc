import React from "react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-1 p-4 lg:flex-row flex-col  bg-background">
      <div className=" lg:basis-1/2 min-h-[150px] md:min-h-[300px] grid bg-primary rounded-xl"></div>
      <div className="lg:basis-1/2 basis-1 px-4">{children}</div>
    </div>
  );
}
