"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { types } from "@theatre/core";
import { getMainSheet } from "@/lib/theatre";
import { viewportStore } from "@/lib/viewport";
import { cn, lerp } from "@/lib/utils";

const GroupContext = createContext<string[] | undefined>(undefined);

function getObjectPath(group: string[] | undefined, name: string): string {
  return (group && group.length > 0 ? group.join(" / ") + " / " : "") + name;
}

export function AnGroup({
  children,
  name,
}: {
  children: React.ReactNode;
  name: string;
}) {
  const parent = useContext(GroupContext);
  const next = React.useMemo(
    () => [...(parent ?? []), name],
    [parent, name]
  );
  return <GroupContext.Provider value={next}>{children}</GroupContext.Provider>;
}

export function useAnValues<T extends Record<string, any>>(
  name: string,
  propsConfig: T
): Record<string, any> {
  const [values, setValues] = useState<Record<string, any>>({});
  const group = useContext(GroupContext);

  useEffect(() => {
    const sheet = getMainSheet();
    const obj = sheet.object(getObjectPath(group, name), propsConfig, {
      reconfigure: true,
    });
    setValues(obj.value);
    return obj.onValuesChange((nextVal) => {
      setValues(nextVal);
    });
  }, [name, group, propsConfig]);

  return values;
}

const posConfig = {
  position: types.compound(
    {
      x: types.number(0, { label: "X" }),
      y: types.number(0, { label: "Y" }),
    },
    { label: "Position (vw/vh)" }
  ),
};

const posRelConfig = {
  positionRelative: types.compound(
    {
      x: types.number(0, { label: "X" }),
      y: types.number(0, { label: "Y" }),
    },
    { label: "Position (%)" }
  ),
};

const rotConfig = {
  rotation: types.number(0, { label: "Rotation (deg)" }),
};

const scaleConfig = {
  scale: types.number(100, { label: "Scale (%)" }),
};

const scaleNonUniformConfig = {
  scaleNonUniform: types.compound(
    {
      x: types.number(100, { label: "X" }),
      y: types.number(100, { label: "Y" }),
    },
    { label: "Scale (%)" }
  ),
};

const scaleFillConfig = {
  scaleFill: types.number(0, {
    label: "Scale to Fill Viewport (%)",
    range: [0, 100],
  }),
  scaleFillClip: types.boolean(true, {
    label: "Clip to Fill Viewport",
  }),
};

const clipConfig = {
  clip: types.compound(
    {
      tl: types.compound(
        { x: types.number(0, { label: "X" }), y: types.number(0, { label: "Y" }) },
        { label: "Top Left" }
      ),
      tr: types.compound(
        {
          x: types.number(100, { label: "X" }),
          y: types.number(0, { label: "Y" }),
        },
        { label: "Top Right" }
      ),
      bl: types.compound(
        {
          x: types.number(0, { label: "X" }),
          y: types.number(100, { label: "Y" }),
        },
        { label: "Bottom Left" }
      ),
      br: types.compound(
        {
          x: types.number(100, { label: "X" }),
          y: types.number(100, { label: "Y" }),
        },
        { label: "Bottom Right" }
      ),
    },
    { label: "Clip (%)" }
  ),
};

const clipFillConfig = {
  clipFill: types.number(0, {
    label: "Clip to Fill Viewport (%)",
    range: [0, 100],
  }),
};

const opacityConfig = {
  opacity: types.number(100, {
    label: "Opacity (%)",
    range: [0, 100],
  }),
};

const centerFillConfig = {
  centerFill: types.number(0, {
    label: "Center to Viewport (%)",
    range: [0, 100],
  }),
};

function getPageOffset(el: HTMLElement) {
  let x = 0;
  let y = 0;
  let cur: HTMLElement | null = el;
  while (cur) {
    x += cur.offsetLeft || 0;
    y += cur.offsetTop || 0;
    cur = cur.offsetParent as HTMLElement | null;
  }
  return {
    x: x - window.scrollX,
    y: y - window.scrollY,
  };
}

export interface AnBaseProps {
  as?: React.ElementType;
  ref?: React.Ref<any>;
  name: string;
  className?: string;
  controlPosition?: boolean;
  controlPositionRelative?: boolean;
  controlRotation?: boolean;
  controlScale?: boolean;
  controlScaleNonUniform?: boolean;
  controlScaleFill?: boolean;
  controlClip?: boolean;
  controlClipFill?: boolean;
  controlOpacity?: boolean;
  controlCenterFill?: boolean;
  children?: React.ReactNode;
}

export type AnProps = AnBaseProps & { [key: string]: any };

const BaseDiv = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(function BaseDiv(props, ref) {
  return <div ref={ref} {...props} />;
});

const AnComponent = React.forwardRef<HTMLElement, AnProps>(function AnComponent(
  {
    as: Component = BaseDiv,
    name,
    className,
    controlPosition = true,
    controlPositionRelative = false,
    controlRotation = true,
    controlScale = true,
    controlScaleNonUniform = false,
    controlScaleFill = false,
    controlClip = false,
    controlClipFill = false,
    controlOpacity = false,
    controlCenterFill = false,
    ...rest
  },
  forwardedRef
) {
  const elRef = useRef<HTMLElement | null>(null);
  const group = useContext(GroupContext);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const sheet = getMainSheet();
    const schema: Record<string, any> = {
      ...(controlPosition ? posConfig : {}),
      ...(controlPositionRelative ? posRelConfig : {}),
      ...(controlRotation ? rotConfig : {}),
      ...(controlScale ? scaleConfig : {}),
      ...(controlScaleNonUniform ? scaleNonUniformConfig : {}),
      ...(controlScaleFill ? scaleFillConfig : {}),
      ...(controlClip ? clipConfig : {}),
      ...(controlClipFill ? clipFillConfig : {}),
      ...(controlOpacity ? opacityConfig : {}),
      ...(controlCenterFill ? centerFillConfig : {}),
    };

    const obj = sheet.object(getObjectPath(group, name), schema, {
      reconfigure: true,
    });

    el.style.willChange = [
      (controlPosition ||
        controlPositionRelative ||
        controlRotation ||
        controlScale ||
        controlScaleNonUniform ||
        controlScaleFill) &&
        "transform",
      controlClip && "clip-path",
      controlOpacity && "opacity",
    ]
      .filter(Boolean)
      .join(", ");

    const applyValues = (v: Record<string, any>) => {
      const node = elRef.current;
      if (!node) return;

      const position = {
        x: v.position?.x ?? 0,
        y: v.position?.y ?? 0,
      };
      const positionRelative = {
        x: v.positionRelative?.x ?? 0,
        y: v.positionRelative?.y ?? 0,
      };
      const rotation: number = v.rotation ?? 0;
      const scale = {
        x: ((v.scale ?? 100) / 100) * ((v.scaleNonUniform?.x ?? 100) / 100),
        y: ((v.scale ?? 100) / 100) * ((v.scaleNonUniform?.y ?? 100) / 100),
      };

      let clipExpand: { l: number; t: number; r: number; b: number } | undefined;

      if ("scaleFill" in v || "clipFill" in v || "centerFill" in v) {
        const scaleFill = v.scaleFill ?? 0;
        const clipFill = v.clipFill ?? 0;
        const centerFill = v.centerFill ?? 0;
        const { offsetWidth, offsetHeight } = node;
        const { x: ox, y: oy } = getPageOffset(node);
        const maxT = Math.max(scaleFill, clipFill, centerFill) / 100;
        const { width: vw, height: vh } = viewportStore.get();
        const vwUnit = vw / 100 || 1;
        const vhUnit = vh / 100 || 1;

        position.x = lerp(maxT, position.x, (vw / 2 - (ox + offsetWidth / 2)) / vwUnit);
        position.y = lerp(maxT, position.y, (vh / 2 - (oy + offsetHeight / 2)) / vhUnit);

        if ("scaleFill" in v && offsetWidth > 0 && offsetHeight > 0) {
          const sfT = scaleFill / 100;
          const coverScale = Math.max(vw / offsetWidth, vh / offsetHeight);
          scale.x *= lerp(sfT, 1, coverScale);
          scale.y *= lerp(sfT, 1, coverScale);

          if (v.scaleFillClip) {
            const scaledW = offsetWidth * coverScale;
            const scaledH = offsetHeight * coverScale;
            const dx = (scaledW - vw) / 2 / scale.x / vwUnit;
            const dy = (scaledH - vh) / 2 / scale.y / vhUnit;
            clipExpand = clipExpand ?? { l: 0, t: 0, r: 0, b: 0 };
            clipExpand.l += lerp(sfT, 0, dx);
            clipExpand.r += lerp(sfT, 0, dx);
            clipExpand.t += lerp(sfT, 0, dy);
            clipExpand.b += lerp(sfT, 0, dy);
          }
        }

        if ("clipFill" in v) {
          const dx = (vw - offsetWidth) / 2 / vwUnit;
          const dy = (vh - offsetHeight) / 2 / vhUnit;
          clipExpand = clipExpand ?? { l: 0, t: 0, r: 0, b: 0 };
          clipExpand.l += lerp(maxT, 0, -dx);
          clipExpand.r += lerp(maxT, 0, -dx);
          clipExpand.t += lerp(maxT, 0, -dy);
          clipExpand.b += lerp(maxT, 0, -dy);
        }
      }

      node.style.transform =
        `translate3d(calc(${position.x} * var(--lvw) + ${positionRelative.x}% + var(--tw-translate-x)), ` +
        `calc(${position.y} * var(--lvh) + ${positionRelative.y}% + var(--tw-translate-y)), 0) ` +
        `rotate(calc(${rotation}deg + var(--tw-rotate))) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) ` +
        `scaleX(calc(${scale.x} * var(--tw-scale-x, 1))) scaleY(calc(${scale.y} * var(--tw-scale-y, 1)))`;

      if ("clip" in v || clipExpand) {
        const c = v.clip ?? {
          tl: { x: 0, y: 0 },
          tr: { x: 100, y: 0 },
          bl: { x: 0, y: 100 },
          br: { x: 100, y: 100 },
        };
        const exp = clipExpand ?? { l: 0, t: 0, r: 0, b: 0 };
        node.style.clipPath = `polygon(calc(${c.tl.x}% + ${exp.l}vw) calc(${c.tl.y}% + ${exp.t}vh), calc(${c.tr.x}% - ${exp.r}vw) calc(${c.tr.y}% + ${exp.t}vh), calc(${c.br.x}% - ${exp.r}vw) calc(${c.br.y}% - ${exp.b}vh), calc(${c.bl.x}% + ${exp.l}vw) calc(${c.bl.y}% - ${exp.b}vh))`;
      }

      if (v.opacity != null) {
        node.style.opacity = `${v.opacity / 100}`;
        node.style.visibility = v.opacity <= 0 ? "hidden" : "";
      }
    };

    const sync = () => applyValues(obj.value);
    sync();

    const unsubViewport = viewportStore.subscribeLazy(sync);
    const unsubObj = obj.onValuesChange(applyValues);

    return () => {
      unsubViewport();
      unsubObj();
    };
  }, [
    name,
    group,
    controlPosition,
    controlPositionRelative,
    controlRotation,
    controlScale,
    controlScaleNonUniform,
    controlScaleFill,
    controlClip,
    controlClipFill,
    controlOpacity,
    controlCenterFill,
  ]);

  const setRefs = useCallback(
    (node: HTMLElement | null) => {
      elRef.current = node;
      if (typeof forwardedRef === "function") {
        forwardedRef(node);
      } else if (forwardedRef && typeof forwardedRef === "object") {
        (forwardedRef as React.MutableRefObject<any>).current = node;
      }
    },
    [forwardedRef]
  );

  const imgLoadingProp =
    "src" in rest && !rest.priority && !rest.loading
      ? { loading: "eager" as const }
      : {};

  return (
    <Component
      ref={setRefs}
      name={name}
      className={cn(
        "[:where(&)]:[--tw-rotate:0deg] [:where(&)]:[--tw-translate-x:0px] [:where(&)]:[--tw-translate-y:0px]",
        className
      )}
      {...imgLoadingProp}
      {...rest}
    />
  );
});

const INTRINSIC_TAGS = ["div", "path", "svg", "g", "span", "img"] as const;

type IntrinsicTagProps = Omit<AnBaseProps, "as"> & { [key: string]: any };

type IntrinsicMap = {
  [K in (typeof INTRINSIC_TAGS)[number]]: React.ForwardRefExoticComponent<
    IntrinsicTagProps & React.RefAttributes<any>
  >;
};

export const An = AnComponent as typeof AnComponent &
  IntrinsicMap & { Group: typeof AnGroup };

An.Group = AnGroup;

for (const tag of INTRINSIC_TAGS) {
  (An as any)[tag] = React.forwardRef<any, IntrinsicTagProps>(function AnTag(
    props,
    ref
  ) {
    return <AnComponent {...props} ref={ref} as={tag} />;
  });
}
