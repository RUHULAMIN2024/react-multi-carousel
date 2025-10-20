import { __ } from "@wordpress/i18n";
import {
  PanelBody,
  PanelRow,
  RangeControl,
  SelectControl,
  ToggleControl,
} from "@wordpress/components";
import {
  Device,
  ItemsPanel,
  Label,
} from "../../../../../../bpl-tools/Components";
import RARMCItemsPanel from "../../../itemsPanel/RARMCItemsPanel";
import { updateData } from "../../../../../../bpl-tools/utils/functions";
import { BControlPro } from "../../../../../../bpl-tools/ProControls";
import { themeOptions } from "../../../../utils/options";
import { themeSwitch } from "../../../../utils/functions";

const General = ({
  attributes,
  setAttributes,
  device,
  isPremium,
  setIsProModalOpen,
  activeSlideIdx,
}) => {
  const { responsive, carouselSettings, theme } = attributes;
  const premiumProps = { isPremium, setIsProModalOpen };

  return (
    <>
      <PanelBody className="bPlPanelBody">
        <SelectControl
          value={theme}
          options={themeOptions}
          onChange={(value) => setAttributes(themeSwitch(value, attributes))}
        />
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("React Multi Carousels", "react-multi-carousel")}
        initialOpen={true}
      >
        <ItemsPanel
          {...{ attributes, setAttributes }}
          arrKey="carouselItems"
          activeIndex={activeSlideIdx}
          newItem={{
            title: "Card Heading One",
            desc: "Transform your ideas into stunning websites with modern design principles.",
            img: "https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTA4L3Jhd3BpeGVsb2ZmaWNlMl9kaWdpdGFsX3BhaW50X21pbmltYWxfaWxsdXN0cmF0aW9uX29mX2NsZWFuX2p1bl8wNzUzYTY0ZC03ZDYxLTRjZjItYmI4YS0wNGMzMjFhYjViYzBfMS5wbmc.png",
          }}
          ItemSettings={RARMCItemsPanel}
          design="single"
          title="title"
          itemLabel="Slide"
        />
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("Options", "react-multi-carousel")}
        initialOpen={false}
      >
        <PanelRow>
          <Label>{__("Items per view", "react-multi-carousel")}</Label>
          <Device />
        </PanelRow>

        <BControlPro
          value={responsive?.[device]?.items}
          onChange={(v) =>
            setAttributes({
              responsive: updateData(responsive, v, device, "items"),
            })
          }
          min={1}
          max={6}
          Component={RangeControl}
          {...premiumProps}
        />

        <ToggleControl
          label={__("Infinite Loop", "react-multi-carousel")}
          checked={carouselSettings?.infinite}
          onChange={(val) =>
            setAttributes({
              carouselSettings: { ...carouselSettings, infinite: val },
            })
          }
        />

        <ToggleControl
          label={__("Auto Play", "react-multi-carousel")}
          checked={carouselSettings?.autoPlay}
          onChange={(val) =>
            setAttributes({
              carouselSettings: { ...carouselSettings, autoPlay: val },
            })
          }
        />

        {carouselSettings?.autoPlay && (
          <RangeControl
            label={__("Auto Play Speed (ms)", "react-multi-carousel")}
            value={carouselSettings?.autoPlaySpeed}
            onChange={(val) =>
              setAttributes({
                carouselSettings: { ...carouselSettings, autoPlaySpeed: val },
              })
            }
            min={1000}
            max={8000}
            step={500}
          />
        )}

        <ToggleControl
          label={__("Show Dots", "react-multi-carousel")}
          checked={carouselSettings?.showDots}
          onChange={(val) =>
            setAttributes({
              carouselSettings: { ...carouselSettings, showDots: val },
            })
          }
        />

        <ToggleControl
          label={__("Show Arrows", "react-multi-carousel")}
          checked={carouselSettings?.showArrows}
          onChange={(val) =>
            setAttributes({
              carouselSettings: { ...carouselSettings, showArrows: val },
            })
          }
        />

        <ToggleControl
          label={__("Keyboard Control", "react-multi-carousel")}
          checked={carouselSettings?.keyBoardControl}
          onChange={(val) =>
            setAttributes({
              carouselSettings: { ...carouselSettings, keyBoardControl: val },
            })
          }
        />
      </PanelBody>
    </>
  );
};

export default General;
