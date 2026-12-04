import "./AminitiesSection.css";

import WifiRoundedIcon from "@mui/icons-material/WifiRounded";
import DirectionsCarFilledRoundedIcon from "@mui/icons-material/DirectionsCarFilledRounded";
import KitchenRoundedIcon from "@mui/icons-material/KitchenRounded";
import AcUnitRoundedIcon from "@mui/icons-material/AcUnitRounded";
import TvRoundedIcon from "@mui/icons-material/TvRounded";
import PetsRoundedIcon from "@mui/icons-material/PetsRounded";
import LocalLaundryServiceRoundedIcon from "@mui/icons-material/LocalLaundryServiceRounded";
import BalconyRoundedIcon from "@mui/icons-material/BalconyRounded";
import PoolRoundedIcon from "@mui/icons-material/PoolRounded";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";
import FireplaceRoundedIcon from "@mui/icons-material/FireplaceRounded";
import FreeBreakfastRoundedIcon from "@mui/icons-material/FreeBreakfastRounded";
import LaptopMacRoundedIcon from "@mui/icons-material/LaptopMacRounded";
import LandscapeRoundedIcon from "@mui/icons-material/LandscapeRounded";
import BeachAccessRoundedIcon from "@mui/icons-material/BeachAccessRounded";
import RestaurantRoundedIcon from "@mui/icons-material/RestaurantRounded";
import SpaRoundedIcon from "@mui/icons-material/SpaRounded";
import OutdoorGrillRoundedIcon from "@mui/icons-material/OutdoorGrillRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";

const iconMap = {
  wifi: <WifiRoundedIcon />,
  parking: <DirectionsCarFilledRoundedIcon />,
  "free parking": <DirectionsCarFilledRoundedIcon />,
  kitchen: <KitchenRoundedIcon />,
  ac: <AcUnitRoundedIcon />,
  "air conditioning": <AcUnitRoundedIcon />,
  heater: <FireplaceRoundedIcon />,
  tv: <TvRoundedIcon />,
  pets: <PetsRoundedIcon />,
  "pet friendly": <PetsRoundedIcon />,
  "pets allowed": <PetsRoundedIcon />,
  laundry: <LocalLaundryServiceRoundedIcon />,
  "washing machine": <LocalLaundryServiceRoundedIcon />,
  balcony: <BalconyRoundedIcon />,
  pool: <PoolRoundedIcon />,
  "swimming pool": <PoolRoundedIcon />,
  gym: <FitnessCenterRoundedIcon />,
  fireplace: <FireplaceRoundedIcon />,
  campfire: <FireplaceRoundedIcon />,
  breakfast: <FreeBreakfastRoundedIcon />,
  meals: <RestaurantRoundedIcon />,
  restaurant: <RestaurantRoundedIcon />,
  workspace: <LaptopMacRoundedIcon />,
  spa: <SpaRoundedIcon />,
  bbq: <OutdoorGrillRoundedIcon />,
  "beach view": <BeachAccessRoundedIcon />,
  "private beach": <BeachAccessRoundedIcon />,
  "lake view": <LandscapeRoundedIcon />,
  "river view": <LandscapeRoundedIcon />,
  "forest view": <LandscapeRoundedIcon />,
  garden: <LandscapeRoundedIcon />,
  nature: <LandscapeRoundedIcon />,
};

export default function AmenitiesSection({ features = [] }) {
  if (!features.length) return null;

  return (
    <section className="amenities-section">
      <div className="section-heading">
        <h2>Amenities & Features</h2>
        <p>Everything you'll have access to during your stay.</p>
      </div>

      <div className="amenities-grid">
        {features.map((feature, index) => {
          const key = String(feature).trim().toLowerCase();
          return (
            <div className="amenity-card" key={index}>
              <div className="amenity-icon">
                {iconMap[key] || <CheckCircleRoundedIcon />}
              </div>

              <span>{feature}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
