/**
 * Panel "Design" (@storybook/addon-designs): muestra un frame de Figma al
 * lado de la story.
 *
 * Uso, en `parameters` del meta o de una story:
 *   parameters: { ...figmaDesign('https://www.figma.com/design/…?node-id=…') }
 *
 * Para obtener el link: en Figma, clic derecho sobre el frame →
 * "Copy link to selection". Figma solo deja embeber archivos compartidos como
 * "Anyone with the link can view"; si no, el panel muestra "Whoops! We can't
 * seem to find that".
 */
export const figmaDesign = (url: string) => ({
  design: { type: 'figma' as const, url },
});
