// Poppins, from src/assets/fonts (the four weights used are copied into
// android/app/src/main/res/font and grouped by res/font/poppins.xml).
//
// MainApplication registers that XML as the family 'Poppins', so a style is
// written the way Figma writes it: fontFamily FONTS.primary + a fontWeight.
// Only 400, 500, 600 and 700 are bundled; any other weight snaps to the nearest.
export const FONTS = {
  primary: 'Poppins',
};

export const FONT_WEIGHTS = {
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
};
