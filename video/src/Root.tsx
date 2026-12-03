import { Composition } from "remotion";
import { Interview } from "./Interview";
import { TitleCard } from "./TitleCard";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="RuthInterview"
        component={Interview}
        // kirstys-mum.mp4 is 40.04s at 24fps.
        durationInFrames={961}
        fps={24}
        width={1920}
        height={1080}
        defaultProps={{
          name: "Ruth Clark",
          caption: "Practising frontline healthworker",
          // Ruth's panel in the call recording; the 1px light fringe on each
          // edge is trimmed off. Cropped from just above her head, which drops
          // the empty wall at the top.
          footage: { src: "kirstys-mum.mp4", x: 1138, width: 606, cropTop: 440 },
        }}
      />
      <Composition
        id="NadiaInterview"
        component={Interview}
        // nadia-haddad.mp4 is 10.93s at 30fps.
        durationInFrames={328}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          name: "Nadia Haddad",
          caption: "Student nurse, East London",
          // Portrait phone footage pillarboxed at x 656–1263; 1px trimmed off
          // each edge. Cropped from just above her hat.
          footage: { src: "nadia-haddad.mp4", x: 657, width: 606, cropTop: 300 },
        }}
      />
      <Composition
        id="TitleCard"
        component={TitleCard}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: "Video title",
          subtitle: "Supporting line goes here",
        }}
      />
    </>
  );
};
