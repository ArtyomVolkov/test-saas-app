"use client";
import React, { useEffect, useRef } from "react";

import "./style.css";
import { connect } from "http2";

type MFEWidgetProps = {
  userData: {
    userId: string;
    sk8Url: string;
    accessKey: string;
    tenantId: string;
  };
};

const MFEWidget: React.FC<MFEWidgetProps> = ({ userData }) => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    window.addEventListener("message", onReceveMessage, false);

    return () => {
      window.removeEventListener("message", onReceveMessage, false);
    };
  }, []);

  const onLoad = () => {
    setTimeout(() => {
      iframeRef.current?.contentWindow?.postMessage(
        {
          type: "sk8-user-data",
          data: {
            connection: "open",
            userId: userData.userId,
          },
        },
        userData.sk8Url
      );
    }, 50);
  };

  const onReceveMessage = (event: MessageEvent) => {
    console.log("3RD-party App message received:", event.data);
  };

  return (
    <div className="sk8-mfe-widget">
      <iframe
        ref={iframeRef}
        onLoad={onLoad}
        src={`${userData.sk8Url}/tenant?tenantId=${userData.tenantId}&accesskey=${userData.accessKey}`}
        title="SK8 app"
        width="100%"
        height="100%"
        style={{ border: "none" }}
      ></iframe>
    </div>
  );
};

export default MFEWidget;
