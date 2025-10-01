import React from 'react';
import {
  FacebookIcon,
  FacebookShareButton,
  TwitterShareButton,
  WhatsappIcon,
  WhatsappShareButton,
  LinkedinIcon,
  LinkedinShareButton,
  EmailIcon,
  EmailShareButton,
  XIcon,
} from 'react-share';

export default function ShareCard({ tripUrl, tripTitle }) {
    console.log("############ tripUrl:", tripUrl);
  const shareUrl = tripUrl;
  const title = tripTitle;

  return (
    <div className="flex gap-3 items-center">
      <FacebookShareButton url={shareUrl}>
        <FacebookIcon size={32} round />
      </FacebookShareButton>

      <TwitterShareButton url={shareUrl} title={title}>
        <XIcon size={32} round />
      </TwitterShareButton>

      <WhatsappShareButton url={shareUrl} title={title} separator=":: ">
        <WhatsappIcon size={32} round />
      </WhatsappShareButton>

      <LinkedinShareButton url={shareUrl}>
        <LinkedinIcon size={32} round />
      </LinkedinShareButton>

      <EmailShareButton url={shareUrl} subject={title} body="Check out this amazing travel plan!">
        <EmailIcon size={32} round />
      </EmailShareButton>
    </div>
  );
}