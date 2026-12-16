"""Generate the spike PNG pixel-art tavern and road tile with Pillow.

Palette matches docs/design.md section 6.1 tokens. Project-owned, self-made.
"""
from PIL import Image

DARK = (27, 29, 36, 255)
TILE = (44, 49, 58, 255)
ROAD = (74, 79, 90, 255)
BODY = (201, 139, 75, 255)
WOOD = (138, 111, 77, 255)
GOLD = (242, 193, 78, 255)
STOCK = (232, 216, 168, 255)


def tavern():
    img = Image.new("RGBA", (64, 64), (0, 0, 0, 0))
    px = img.load()

    def rect(x0, y0, x1, y1, color):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                px[x, y] = color

    # Walls with a dark outline.
    rect(4, 27, 53, 60, DARK)
    rect(6, 29, 51, 58, BODY)
    # Roof: stepped pixel triangle with a ridge line.
    for row, y in enumerate(range(8, 28)):
        half = 3 + row
        cx = 29
        rect(cx - half, y, cx + half, y, DARK)
        if half > 2:
            rect(cx - half + 2, y, cx + half - 2, y, WOOD)
    rect(10, 16, 48, 16, TILE)
    # Door and knob.
    rect(20, 41, 32, 58, DARK)
    rect(22, 43, 30, 58, TILE)
    rect(28, 50, 29, 50, GOLD)
    # Windows with cross bars.
    for wx in (9, 37):
        rect(wx - 1, 32, wx + 10, 43, DARK)
        rect(wx, 33, wx + 9, 42, GOLD)
        rect(wx + 4, 33, wx + 5, 42, DARK)
        rect(wx, 37, wx + 9, 38, DARK)
    # Hanging sign and crate stack as stock place marker.
    rect(43, 29, 54, 38, DARK)
    rect(44, 30, 53, 36, STOCK)
    rect(47, 32, 50, 34, BODY)
    rect(49, 49, 61, 59, DARK)
    rect(50, 50, 60, 58, WOOD)
    rect(51, 53, 59, 53, STOCK)
    rect(51, 56, 59, 56, STOCK)
    rect(52, 41, 60, 49, DARK)
    rect(53, 42, 59, 48, WOOD)
    rect(53, 45, 59, 45, STOCK)
    return img


def road():
    img = Image.new("RGBA", (32, 32), ROAD)
    px = img.load()

    def rect(x0, y0, x1, y1, color):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                px[x, y] = color

    # Tile edges and lane marks.
    rect(0, 0, 31, 0, TILE)
    rect(0, 31, 31, 31, TILE)
    rect(14, 3, 17, 10, STOCK)
    rect(14, 20, 17, 27, STOCK)
    # Small pebble marks.
    rect(5, 8, 8, 8, TILE)
    rect(23, 13, 26, 13, TILE)
    rect(5, 24, 9, 24, TILE)
    rect(24, 27, 27, 27, TILE)
    return img


if __name__ == "__main__":
    tavern().save("spikes/v2-art/png/tavern.png")
    road().save("spikes/v2-art/png/road.png")
    print("wrote tavern.png (64x64) and road.png (32x32)")
