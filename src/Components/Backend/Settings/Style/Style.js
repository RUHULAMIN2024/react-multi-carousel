import { __ } from "@wordpress/i18n";
import {
  PanelBody,
  PanelRow,
  __experimentalUnitControl as UnitControl,
} from "@wordpress/components";
import {
  Background,
  BoxControl,
  ColorControl,
  Device,
  Label,
  ShadowControl,
  Typography,
} from "../../../../../../bpl-tools/Components";
import { updateData } from "../../../../../../bpl-tools/utils/functions";
import { BorderControl } from "../../../../../../bpl-tools/Components/Deprecated";

const Style = ({ attributes, setAttributes, device }) => {
  const { styles = {} } = attributes;
  const { container, heading, card } = styles;
  return (
    <>
      <PanelBody
        className="bPlPanelBody"
        title={__("Container", "react-multi-carousel")}
        initialOpen={false}
      >
        <Background
          label="Background"
          value={container?.bg}
          onChange={(v) => {
            setAttributes({
              styles: updateData(styles, v, "container", "bg"),
            });
          }}
          defaults={"#0000"}
        />

        <PanelRow>
          <Label>Padding</Label>
          <Device />
        </PanelRow>
        <BoxControl
          values={container?.padding?.[device]}
          onChange={(v) => {
            setAttributes({
              styles: updateData(styles, v, "container", "padding", device),
            });
          }}
          resetValues={{
            top: "48px",
            right: "16px",
            bottom: "48px",
            left: "16px",
          }}
        />

        <BoxControl
          label="Radius"
          values={container?.radius}
          onChange={(v) => {
            setAttributes({
              styles: updateData(styles, v, "container", "radius"),
            });
          }}
          resetValues={{
            top: "10px",
            right: "10px",
            bottom: "10px",
            left: "10px",
          }}
        />
      </PanelBody>
      <PanelBody
        className="bPlPanelBody"
        title={__("Heading", "react-multi-carousel")}
        initialOpen={false}
      >
        <Typography
          label="Typography"
          value={heading?.typo}
          onChange={(v) => {
            setAttributes({
              styles: updateData(styles, v, "heading", "typo"),
            });
          }}
        />
        <ColorControl
          label="Color"
          value={heading?.color}
          onChange={(v) => {
            setAttributes({
              styles: updateData(styles, v, "heading", "color"),
            });
          }}
        />
      </PanelBody>

      <PanelBody
        className="bPlPanelBody"
        title={__("Card", "react-multi-carousel")}
        initialOpen={false}
      >
        <Background
          label="Background"
          value={card?.bg}
          onChange={(v) => {
            setAttributes({
              styles: updateData(styles, v, "card", "bg"),
            });
          }}
        />

        <BorderControl
          label="Border"
          value={card?.border}
          onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "card", "border"),
            })
          }
        />

        <ShadowControl
          label={__("Shadow", "react-multi-carousel")}
          value={card?.shadow}
          onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "card", "shadow"),
            })
          }
        />

        <ShadowControl
          label={__("Hover Shadow", "react-multi-carousel")}
          value={card?.hoverShadow}
          onChange={(v) =>
            setAttributes({
              styles: updateData(styles, v, "card", "hoverShadow"),
            })
          }
        />

        {/* <UnitControl
          className="mt20"
          label="Image Height"
          value={card?.img?.height}
          onChange={(v) => {
            setAttributes({
              styles: updateData(styles, v, "card", "img", "height"),
            });
          }}
        /> */}

        <Typography
          label="Title Typo"
          value={card?.title.typo}
          onChange={(v) => {
            setAttributes({
              styles: updateData(styles, v, "card", "title", "typo"),
            });
          }}
        />
        <ColorControl
          label="Title Color"
          value={card?.title?.color}
          onChange={(v) => {
            setAttributes({
              styles: updateData(styles, v, "card", "title", "color"),
            });
          }}
        />

        <Typography
          label="Description Typo"
          value={card?.desc.typo}
          onChange={(v) => {
            setAttributes({
              styles: updateData(styles, v, "card", "desc", "typo"),
            });
          }}
        />
        <ColorControl
          label="Description Color"
          value={card?.desc?.color}
          onChange={(v) => {
            setAttributes({
              styles: updateData(styles, v, "card", "desc", "color"),
            });
          }}
        />
      </PanelBody>
    </>
  );
};

export default Style;
