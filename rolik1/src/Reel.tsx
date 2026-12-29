import {AbsoluteFill, staticFile} from "remotion";
import {Captions, Ink} from "./Captions";
import {C, Scene} from "./lib";
import {BackScene, CardsScene, ContractScene, OakScene, PocketScene, TvScene, YearScene} from "./scenesA";
import {BlocksScene, CodeScene, DateScene, JavaScene, NetScene, RankScene, RenameScene} from "./scenesB";
import {Sound} from "./Sound";

const dark = {text: C.cream, chip: C.orange, chipText: C.ink};
const light = {text: C.ink, chip: C.orange, chipText: C.ink};
const flood = {text: C.ink, chip: C.ink, chipText: C.cream};
const INKS: Ink[] = [
  {from: 0, ...dark}, {from: 6.65, ...light}, {from: 9.55, ...flood}, {from: 11.7, ...dark}, {from: 30.4, ...light},
  {from: 35.0, ...flood}, {from: 35.98, ...light}, {from: 43.8, ...dark},
];

export const Reel = () => (
  <AbsoluteFill style={{background: C.espresso}}>
    <Scene name="Хук: телевизор" from={0} to={3.7} bg={C.espresso}><TvScene /></Scene>
    <Scene name="Карман" from={3.15} to={7.05} enter="up" bg="#24476e"><PocketScene /></Scene>
    <Scene name="Симка и карта" from={6.5} to={9.8} enter="iris" at={[540, 930]} bg={C.cream}><CardsScene /></Scene>
    <Scene name="1991" from={9.3} to={12.05} enter="left" bg={C.orange}><YearScene /></Scene>
    <Scene name="Oak" from={11.5} to={18.45} enter="iris" at={[540, 700]} bg={C.forest}><OakScene /></Scene>
    <Scene name="Контракт" from={17.95} to={24.2} enter="up" bg={C.espresso}><ContractScene /></Scene>
    <Scene name="Назад в Sun" from={23.65} to={28.3} enter="left" bg="#080504"><BackScene /></Scene>
    <Scene name="Интернет" from={27.85} to={30.75} enter="iris" at={[540, 700]} bg={C.navy}><NetScene /></Scene>
    <Scene name="Имя занято" from={30.2} to={35.4} enter="up" bg={C.cream}><RenameScene /></Scene>
    <Scene name="Java" from={34.92} to={36.3} enter="iris" at={[540, 740]} bg={C.orange}><JavaScene /></Scene>
    <Scene name="23 мая 1995" from={35.8} to={41.1} enter="up" bg={C.cream}><DateScene /></Scene>
    <Scene name="Блоки" from={40.62} to={44.05} enter="iris" at={[540, 860]} bg={C.sky}><BlocksScene /></Scene>
    <Scene name="Рейтинг" from={43.6} to={50.4} enter="up" bg={C.espresso}><RankScene /></Scene>
    <Scene name="Код" from={49.95} to={54.95} enter="left" bg={C.espresso}><CodeScene /></Scene>
    <AbsoluteFill style={{backgroundImage: `url(${staticFile("grain.png")})`, opacity: 0.07, mixBlendMode: "overlay"}} />
    <Captions inks={INKS} />
    <Sound />
  </AbsoluteFill>
);
