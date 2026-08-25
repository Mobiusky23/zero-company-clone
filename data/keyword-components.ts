import Wiki from '@/generated/keywords/wiki.mjs';
import BestTeam from '@/generated/keywords/best-team.mjs';
import TierList from '@/generated/keywords/tier-list.mjs';
import Potato from '@/generated/keywords/potato.mjs';
import Characters from '@/generated/keywords/characters.mjs';
import Guide from '@/generated/keywords/guide.mjs';
import Build from '@/generated/keywords/build.mjs';
import GhostSkills from '@/generated/keywords/ghost-skills.mjs';
import HuntressSkills from '@/generated/keywords/huntress-skills.mjs';
import UnlockLastMap from '@/generated/keywords/unlock-last-map.mjs';
import Ps5 from '@/generated/keywords/ps5.mjs';
import Ps5ReleaseDate from '@/generated/keywords/ps5-release-date.mjs';
import Xbox from '@/generated/keywords/xbox.mjs';
import Switch from '@/generated/keywords/switch.mjs';
import GamePass from '@/generated/keywords/game-pass.mjs';
import Cheat from '@/generated/keywords/cheat.mjs';
import Trainer from '@/generated/keywords/trainer.mjs';
import Mods from '@/generated/keywords/mods.mjs';
import SteamKey from '@/generated/keywords/steam-key.mjs';
import PriceHistory from '@/generated/keywords/price-history.mjs';

export const keywordComponents = {
  wiki:Wiki,'best-team':BestTeam,'tier-list':TierList,potato:Potato,characters:Characters,guide:Guide,build:Build,
  'ghost-skills':GhostSkills,'huntress-skills':HuntressSkills,'unlock-last-map':UnlockLastMap,ps5:Ps5,
  'ps5-release-date':Ps5ReleaseDate,xbox:Xbox,switch:Switch,'game-pass':GamePass,cheat:Cheat,trainer:Trainer,
  mods:Mods,'steam-key':SteamKey,'price-history':PriceHistory,
} as const;
