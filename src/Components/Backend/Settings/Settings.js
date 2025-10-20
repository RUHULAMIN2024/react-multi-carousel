import { __ } from "@wordpress/i18n";
import {
  InspectorControls,
  BlockControls,
  AlignmentToolbar,
} from "@wordpress/block-editor";
import { TabPanel } from "@wordpress/components";
import { tabController } from "../../../../../bpl-tools/utils/functions";
import General from "./General/General";
import Style from "./Style/Style";
import { blocks, generalStyleTabs } from "../../../utils/options";
import { withSelect } from "@wordpress/data";
import { useState } from "react";
import { compose } from "@wordpress/compose";
import { AboutProModal } from "../../../../../bpl-tools/ProControls";
import { BplBlockPreview } from "../../../../../bpl-tools/Components";

const Settings = ({
  attributes,
  setAttributes,
  device,
  isPremium,
  siteUrl,
  clientId,
  activeSlideIdx,
}) => {
  const { theme } = attributes;
  const [isProModalOpen, setIsProModalOpen] = useState(false);
  const siteLocation = `${siteUrl}/wp-admin/edit.php?post_type=rarmc&page=react-multi-carousel-help#/pricing`;

  return (
    <>
      <InspectorControls>
        <TabPanel
          className="bPlTabPanel wp-block-react-multi-carousel-react-multi-carousel"
          activeClass="activeTab"
          tabs={generalStyleTabs}
          onSelect={tabController}
        >
          {(tab) => (
            <>
              {"general" === tab.name && (
                <General
                  attributes={attributes}
                  setAttributes={setAttributes}
                  device={device}
                  isPremium={isPremium}
                  setIsProModalOpen={setIsProModalOpen}
                  activeSlideIdx={activeSlideIdx}
                />
              )}

              {"style" === tab.name && (
                <Style
                  attributes={attributes}
                  setAttributes={setAttributes}
                  device={device}
                  isPremium={isPremium}
                  setIsProModalOpen={setIsProModalOpen}
                />
              )}
            </>
          )}
        </TabPanel>
      </InspectorControls>

      <BlockControls>
        <BplBlockPreview blocks={blocks} clientId={clientId} value={theme} />
      </BlockControls>

      <AboutProModal
        isProModalOpen={isProModalOpen}
        setIsProModalOpen={setIsProModalOpen}
        link={siteLocation}
      >
        <div
          style={{ fontFamily: "inherit", color: "#333", lineHeight: "1.6" }}
        >
          <h3
            style={{
              fontSize: "18px",
              fontWeight: "600",
              marginBottom: "8px",
            }}
          >
            {__("Premium Feature", "react-multi-carousel")}
          </h3>

          <p
            style={{
              fontSize: "14px",
              marginBottom: "12px",
            }}
          >
            {__(
              "This feature is available only in the Pro version. Upgrade now to unlock enhanced customization and advanced design options.",
              "react-multi-carousel"
            )}
          </p>

          <ul style={{ paddingLeft: "18px", margin: 0 }}>
            <li style={{ marginBottom: "6px" }}>
              <strong>
                {__("Typography Control:", "react-multi-carousel")}
              </strong>{" "}
              {__(
                "Customize font family, size, weight, and spacing for titles and descriptions.",
                "react-multi-carousel"
              )}
            </li>
            <li style={{ marginBottom: "6px" }}>
              <strong>{__("Advanced Styling:", "react-multi-carousel")}</strong>{" "}
              {__(
                "Access gradient backgrounds, hover effects, and premium color palettes.",
                "react-multi-carousel"
              )}
            </li>
            <li style={{ marginBottom: "6px" }}>
              <strong>
                {__("Layout Flexibility:", "react-multi-carousel")}
              </strong>{" "}
              {__(
                "Fine-tune alignment, spacing, and responsiveness for your content blocks.",
                "react-multi-carousel"
              )}
            </li>
          </ul>
        </div>
      </AboutProModal>
    </>
  );
};

export default compose(
  withSelect((select) => {
    return {
      siteUrl: select("core").getSite()?.url,
    };
  })
)(Settings);
