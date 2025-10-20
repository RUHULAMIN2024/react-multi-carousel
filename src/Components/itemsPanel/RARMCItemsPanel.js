import { TextareaControl, TextControl } from "@wordpress/components";
import { updateData } from "../../../../bpl-tools/utils/functions";
import { InlineMediaUpload } from "../../../../bpl-tools/Components";

const RARMCItemsPanel = ({ attributes, index, setAttributes }) => {
  const { carouselItems } = attributes;
  const currentSlide = carouselItems[index] || {};

  return (
    <>
      <TextControl
        label="Title"
        value={currentSlide?.title}
        onChange={(v) =>
          setAttributes({
            carouselItems: updateData(carouselItems, v, index, "title"),
          })
        }
      />
      <TextareaControl
        label="Description"
        value={currentSlide?.desc}
        onChange={(v) =>
          setAttributes({
            carouselItems: updateData(carouselItems, v, index, "desc"),
          })
        }
      />
      <InlineMediaUpload
        label="Banner"
        value={currentSlide?.img}
        onChange={(v) =>
          setAttributes({
            carouselItems: updateData(carouselItems, v, index, "img"),
          })
        }
      />
    </>
  );
};

export default RARMCItemsPanel;
