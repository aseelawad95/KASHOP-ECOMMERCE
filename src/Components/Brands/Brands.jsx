import { useRef, useState } from "react";
import { Box, Button, CircularProgress, Typography } from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import useBrands from "../../hooks/useBrands";
import BrandsItem from "./BrandsItem";

export default function Brands() {
  const { data, isPending, isError, error } = useBrands();
  const [showAll, setShowAll] = useState(false);

  const scrollRef = useRef(null);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false });

  const handleMouseDown = (e) => {
    drag.current = {
      active: true,
      startX: e.pageX,
      startScroll: scrollRef.current.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e) => {
    if (!drag.current.active) return;
    const dx = e.pageX - drag.current.startX;
    if (Math.abs(dx) > 5) drag.current.moved = true;
    scrollRef.current.scrollLeft = drag.current.startScroll - dx;
  };

  const stopDrag = () => {
    drag.current.active = false;
  };

  const handleClickCapture = (e) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  if (isPending) {
    return (
      <Box className="flex justify-center bg-page py-16">
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Box className="flex justify-center bg-page px-4 py-16">
        <Typography color="error" className="text-center">
          {error?.message || "Something went wrong while loading brands."}
        </Typography>
      </Box>
    );
  }

  return (
    <Box
      component="section"
      className="w-full overflow-x-hidden bg-page px-3 py-8 sm:px-4 sm:py-10 lg:px-5 lg:py-12"
    >
      <Box className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 lg:px-7">
        {/* ============ header ============ */}
        <Box className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <Box>
            <Typography
              variant="caption"
              className="block text-[11px] font-bold uppercase tracking-wider text-brand"
            >
              Catalog Architecture
            </Typography>
            <Typography
              variant="h2"
              component="h2"
              className="mt-1 text-2xl font-bold tracking-tight text-ink sm:text-3xl md:text-4xl"
            >
              Curated Brands
            </Typography>
          </Box>

          <Button
            onClick={() => setShowAll((prev) => !prev)}
            endIcon={
              <ChevronRightIcon
                fontSize="small"
                className={`transition-transform ${showAll ? "-rotate-90" : ""}`}
              />
            }
            className="self-start px-0 text-sm font-semibold normal-case text-brand hover:bg-transparent hover:underline sm:self-auto"
          >
            {showAll ? "Show Less" : "View All Departments"}
          </Button>
        </Box>

        {/* ============ content ============ */}
        {showAll ? (
          <Box className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-6">
            {data.map((brand) => (
              <BrandsItem key={brand.id} brands={brand} />
            ))}
          </Box>
        ) : (
          <Box
            ref={scrollRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={stopDrag}
            onMouseLeave={stopDrag}
            onClickCapture={handleClickCapture}
            onDragStart={(e) => e.preventDefault()}
            className="
              mt-5 flex gap-3 overflow-x-auto pb-3 sm:mt-6 sm:gap-4
              cursor-grab active:cursor-grabbing select-none
              scrollbar-none [&::-webkit-scrollbar]:hidden
            "
          >
            {data.map((brand) => (
              <Box
                key={brand.id}
                sx={{ flex: "0 0 auto", width: { xs: 140, sm: 160, lg: 180 } }}
              >
                <BrandsItem brands={brand} />
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
}