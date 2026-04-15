import DiamondImg from '../assets/dimond.webp';
import BombImg from '../assets/bomb.webp';

export type TileContent = "diamond" | "bomb" | null;

export interface TileProps {
    content: TileContent;
    isRevealed: boolean;
    isGameOver: boolean;
    onClick: () => void;
}

export const Tile: React.FC<TileProps> = ({ content, isRevealed, isGameOver, onClick }) => {
    let bgStyle = "bg-[#272a30] hover:bg-[#23272c]";
    if (isRevealed || isGameOver) {
        if (content === "bomb") {
            bgStyle = isRevealed ? "bg-[#272a30]" : "bg-[#272a30] opacity-50";
        } else {
            bgStyle = isRevealed ? "bg-[#7d40cf]" : "bg-[#7d40cf] opacity-30";
        }
    }
    return (
        <div
            onClick={onClick}
            className={`relative flex items-center justify-center rounded-lg cursor-pointer transition-all duration-200 aspect-square ${bgStyle}`}
        >
            {(isRevealed || isGameOver) && content && (
                <img
                    src={content === "bomb" ? BombImg : DiamondImg}
                    alt={content}
                />
            )}
        </div>
    );
}
