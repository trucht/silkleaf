# Silkleaf palette

The three themes follow the same path through a bamboo grove. **Glow** pairs pale blue sky with ink and terracotta. **Blush** brings afternoon light into the shade. **Hush** catches the yellow of fireflies against deep green.

[Explore the palette offline](https://github.com/trucht/silkleaf/releases/latest/download/Silkleaf-Preview.html) · [Shared design tokens](../tokens/silkleaf.tokens.json) · [Zed overrides](../ports/zed/tokens.json)

## Zed colors

<p align="center">
  <img width="32%" src="grove/glow.svg" alt="Glow · Light sky, ink and terracotta in TSX">
  <img width="32%" src="grove/blush.svg" alt="Blush · Bamboo green, honey and Rose Clay in TSX">
  <img width="32%" src="grove/hush.svg" alt="Hush · Deep green, moonlight and firefly yellow in TSX">
</p>

In Zed, JSX components, constants and booleans share one color. Props use the leaf green of object properties. In **Blush**, this keeps Rose Clay distinct from the orange used for numbers.

<!-- zed-colors -->

| Role | Glow | Blush | Hush |
| --- | --- | --- | --- |
| Editor | `#F4FAFF` | `#445A4E` | `#122021` |
| Panel | `#DCEAE5` | `#304539` | `#1C322F` |
| Active line | `#E0EFE7` | `#354A3C` | `#233A35` |
| Selected item | `#B6D4C7` | `#1D3127` | `#304E46` |
| Text | `#2A4052` | `#F1F6E9` | `#D9E5DB` |
| Keyword | `#58701C` | `#CFE987` | `#B1D08D` |
| Function | `#0B4C40` | `#9DE0AD` | `#9BD5B2` |
| Type | `#202B25` | `#FFE5A0` | `#D6E9ED` |
| JSX component | `#984F37` | `#E7C3B8` | `#E5A17D` |
| JSX prop | `#46632A` | `#D6ECBE` | `#C4DCB0` |
| Number | `#984F37` | `#FFBF83` | `#F4E586` |
| String | `#785D36` | `#F5EAC1` | `#E3DDB7` |

<!-- end zed-colors -->

The table and TSX samples come from the [packaged Zed theme](../packages/zed/themes/silkleaf.json). Other apps use the shared palette unless their port specifies a different mapping.

[All apps](../README.md#install) · [Zed setup](../ports/zed) · [Build with Sprout](SPROUT.md)
