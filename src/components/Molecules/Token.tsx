import { useNavigate } from "react-router-dom";
import { useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';

interface TokenProps {
  ca: string,
  name?: string,
  symbol?: string,
  image?: string,
  toggle: () => void
}

const Token = ({ ca, name, symbol, image, toggle }: TokenProps) => {
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.up('lg'));

  const navigate = useNavigate();

  const handleTokenClick = () => {
    console.log("Token Clicked");
    navigate(`/token/${ca}`);
    if(!isLargeScreen) {
      toggle();
    }
  }

  return (
    <div className="cursor-pointer border-b border-border flex flex-row gap-2 items-center px-4 py-2" onClick={handleTokenClick}>
      <img src={image} className="w-8 h-8 rounded-full" alt="Token Image"></img>
      <div className="w-full">
        <span className="font-bold">{name} ({symbol})</span>
      </div>
    </div>
  )
}

export default Token;