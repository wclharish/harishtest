// url=https://www.figma.com/file/5FwQzcYuoeVLLzKyeVIVdJ/Pure-Fashions-UI-2026?node-id=2-3332
// source=blocks/_header-menu.liquid
// component=Navigation item
import figma from 'figma'

const instance = figma.selectedInstance

const label = instance.getString('Label')
const state = instance.getEnum('State', {
  Default: 'default',
  Hover: 'hover',
  Focus: 'focus',
  Expanded: 'expanded',
})
const emphasis = instance.getEnum('Emphasis', {
  Standard: 'standard',
  Offers: 'offers',
})

const offers = emphasis === 'offers'
const expanded = state === 'expanded'

export default {
  example: figma.code`<li class="menu-list__list-item${offers ? ' menu-list__list-item--offers' : ''}">
  <a class="menu-list__link" href="{{ link.url }}">
    ${offers ? '<img class="menu-list__tag" src="{{ \'icon-nav-tag.svg\' | asset_url }}" alt="" width="16" height="16">' : ''}
    <span class="menu-list__link-title">${label}</span>
  </a>
  ${expanded ? '<img class="menu-list__chevron menu-list__chevron--up" src="{{ \'icon-nav-chevron-up.svg\' | asset_url }}" alt="" width="14" height="14">' : ''}
</li>`,
  id: 'navigation-item',
  metadata: {
    nestable: true,
    props: {
      state,
      emphasis,
    },
  },
}
