import { withSelect } from "@wordpress/data";
import { useBlockProps } from "@wordpress/block-editor";
import Settings from "./Settings/Settings";
import Style from "../Common/Style";
import { usePremiumInEditor } from "../../../../bpl-tools/hooks";
import Slider from "../Common/Slider";
import { useState } from "react";
import ClipBoard from "../../shortcode/clipBoard";

const Edit = (props) => {
  const { attributes, setAttributes, clientId, device, postType, postId } =
    props;

  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const isPremium = window.rarmcIsPremium || false;
  // const { isPremium, isLoading } = usePremiumInEditor(
  //   "rarmcUtils",
  //   "rarmcPremiumChecker"
  // );
  return (
    <>
      <Settings
        {...{
          attributes,
          setAttributes,
          device,
          isPremium,
          clientId,
          activeSlideIdx,
          setActiveSlideIdx,
        }}
      />

      <div
        {...useBlockProps({
          draggable: false,
        })}
      >
        <Style
          attributes={attributes}
          id={`block-${clientId}`}
          device={device}
        />
        {postType == "rarmc" && (
          <ClipBoard shortcode={`[rarmc id=${postId}]`} />
        )}
        <Slider
          attributes={attributes}
          isPremium={isPremium}
          isEditor={true}
          setAttributes={setAttributes}
          activeSlideIdx={activeSlideIdx}
          setActiveSlideIdx={setActiveSlideIdx}
        />
      </div>
    </>
  );
};

export default withSelect((select) => {
  const { getDeviceType, getCurrentPostId, getCurrentPostType } =
    select("core/editor");
  return {
    device: getDeviceType()?.toLowerCase(),
    postType: getCurrentPostType(),
    postId: getCurrentPostId(),
  };
})(Edit);
