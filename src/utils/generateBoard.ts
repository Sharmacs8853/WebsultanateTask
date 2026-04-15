export const generateBoard = (minesCount: number) => {
    const board = Array(25).fill("diamond");
    let bombsPlaced = 0;
    while (bombsPlaced < minesCount) {
        const randomIndex = Math.floor(Math.random() * 25);
        if (board[randomIndex] === "diamond") {
            board[randomIndex] = "bomb";
            bombsPlaced++;
        }
    }
    return board;
};