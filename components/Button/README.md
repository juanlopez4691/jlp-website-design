Square buttons (`radius-none`, 0) with a 2px border. 48px high: padding 12 `space-3` by 24 `space-6`, border included. `button` text style. Penpot name `button`.

Penpot variants: `Type` (`primary`, `secondary`, `primary-on-dark`, `secondary-on-dark`) and `State` (`default`, `hover`, `focus`).

| Type | Where | Default | Hover |
|---|---|---|---|
| primary | light blocks, one per block | `ink` fill and border, `mint` text | `saffron` fill, `ink` text, ink border |
| secondary | light blocks | transparent, `ink` border and text | `ink` fill, `mint` text |
| primary-on-dark | dark blocks | `saffron` fill and border, `ink` text | `ink` fill and border, `mint` text |
| secondary-on-dark | dark blocks | transparent, `mint` border and text | `mint` fill, `ink` text |

Border rule: a light fill (saffron, mint) gets an ink border only where it would blend into the block behind it. On a dark block it has none, so `primary-on-dark` has a saffron border, not an ink one. The hover of `primary` keeps its ink border because the saffron fill would blend into a saffron block.

Focus (keyboard only): two rings outside the border, a 2px gap and then a 2px ring.

| Type | Gap | Ring |
|---|---|---|
| primary, secondary | `mint` | `ink` |
| primary-on-dark, secondary-on-dark | `ink` | `saffron` |

In the site use `:focus-visible`, not `:focus`, and no `box-shadow`, so the focus stays visible in forced-colors mode. The gap and ring colors are plain values in Penpot, not tokens. Labels in sentence case: "Tell me about your project", "Email me".

## Small: "Let's talk"

The header call to action, from `lg` up. 112 x 40, padding 8 `space-2` by 18, border included. `surface.ink` fill and border, `color.mint` text (`font.size.button`, weight 600). Hover and focus as `primary`. Penpot name `V3 / button-small`.

## Close

Closes the open menu, from `lg` up. 112 x 40, padding 8 `space-2` by 16 `space-4`, border included. Transparent, border and text in `text.on-light`: "Close" and an 18px X, 10px apart (`space-2-5`). On hover, `ink` fill and `saffron` text. Penpot name `V3 / button-close`.

Both are 112px wide in English and Spanish, so the language switcher does not move when the menu opens. Below `lg` there is no close button: `menu-button` swaps between its menu and close states in the same place, at the same size.
