import {Audio} from "@remotion/media";
import {Sequence, staticFile, useVideoConfig} from "remotion";
import {W} from "./lib";

// [файл, секунда, громкость]: каждый эффект стоит на слове или переходе
const FX: [string, number, number][] = [
  ["static", 0, 0.1], ["stamp", W("отвергло") + 0.1, 0.42], ["tvoff", W("телевидение") + 0.1, 0.3],
  ["whoosh", 3.1, 0.2], ["paper", W("лежит") + 0.25, 0.16],
  ["whoosh", 6.5, 0.18], ["pop", W("симке"), 0.3], ["paper", W("банковской") - 0.15, 0.2], ["pop", W("банковской") + 0.15, 0.26],
  ["whoosh", 9.25, 0.18], ["roll", 9.42, 0.34], ["boom", 10.75, 0.3],
  ["pop", W("придумывают"), 0.28], ["tick", W("умной"), 0.2], ["tick", W("умной") + 0.18, 0.2],
  ["leaves", W("называют"), 0.24], ["pop", W("oak"), 0.24],
  ["whoosh", 17.9, 0.18], ["pop", W("телеприставке"), 0.24], ["whoosh", W("проигрывают") - 0.05, 0.2], ["stamp", W("проигрывают") + 0.42, 0.42], ["leaves", 22.3, 0.22],
  ["whoosh", W("возвращают"), 0.15], ["boom", W("обратно") + 0.35, 0.2], ["tvoff", W("конец"), 0.32],
  ["whoosh", W("разворачивается") - 0.1, 0.2], ["boom", W("интернет") - 0.25, 0.28],
  ["whoosh", 30.15, 0.16], ["stamp", W("занято") + 0.05, 0.38], ["keys", W("переименовывают"), 0.24], ["keys", W("Так") + 0.05, 0.16],
  ["boom", W("Java"), 0.36], ["steam", W("Java") + 0.05, 0.2],
  ["paper", W("23") - 0.05, 0.26], ["tick", W("1995"), 0.18], ["whoosh", W("показывают") - 0.15, 0.18], ["pop", W("миру"), 0.24],
  ["blocks", W("позже") - 0.02, 0.3],
  ["whoosh", 43.55, 0.16], ["pop", W("декабрь"), 0.2], ["boom", W("третьем"), 0.26], ["stamp", W("третьем") + 0.38, 0.16], ["tick", W("tiobe"), 0.2],
  ["whoosh", 50.0, 0.2], ["keys", W("учится"), 0.2], ["stamp", W("отказа") + 0.03, 0.26], ["keys", W("хочет") - 0.05, 0.22], ["boom", W("хочет") + 0.6, 0.2],
];

export const Sound = () => {
  const {fps} = useVideoConfig();
  return (
    <>
      <Audio name="Озвучка" src={staticFile("voice-mix.wav")} />
      <Audio name="Эмбиент" src={staticFile("ambient.mp3")} />
      {FX.map(([file, at, volume], i) => (
        <Sequence key={i} name={`fx ${file}`} from={Math.round(at * fps)} layout="none"><Audio src={staticFile(`sfx/${file}.wav`)} volume={volume} /></Sequence>
      ))}
    </>
  );
};
