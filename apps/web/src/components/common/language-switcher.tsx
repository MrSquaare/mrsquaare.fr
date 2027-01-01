import type { RecipeVariantProps } from "@sandwich-ui/core/css";
import type { FC } from "react";

import { sva } from "@sandwich-ui/core/css";
import {
  Button,
  Menu,
  MenuContent,
  MenuItem,
  MenuPositioner,
  MenuTrigger,
} from "@sandwich-ui/react";

import { m } from "../../paraglide/messages";
import { getLocale, setLocale } from "../../paraglide/runtime";

const languageSwitcherRecipe = sva({
  base: {
    srOnly: {
      srOnly: true,
    },
    triggerButton: {
      alignItems: "center",
      justifyContent: "center",
      p: 0,
    },
  },
  defaultVariants: {
    size: "md",
  },
  slots: ["triggerButton", "srOnly"],
  variants: {
    size: {
      lg: {
        triggerButton: {
          height: 12,
          width: 12,
        },
      },
      md: {
        triggerButton: {
          height: 10,
          width: 10,
        },
      },
    },
  },
});

export type LanguageSwitcherProps = RecipeVariantProps<typeof languageSwitcherRecipe>;

export const LanguageSwitcher: FC<LanguageSwitcherProps> = (props) => {
  const language = getLocale();
  const classes = languageSwitcherRecipe(props);

  return (
    <Menu>
      <MenuTrigger asChild>
        <Button
          className={classes.triggerButton}
          color={"secondary"}
          size={"lg"}
          variant={"outlined"}
        >
          {language.toUpperCase()}
          <span className={classes.srOnly}>{m["common.language.switch"]()}</span>
        </Button>
      </MenuTrigger>
      <MenuPositioner>
        <MenuContent>
          <MenuItem onClick={() => setLocale("en")} value={"en"}>
            English
          </MenuItem>
          <MenuItem onClick={() => setLocale("fr")} value={"fr"}>
            Français
          </MenuItem>
        </MenuContent>
      </MenuPositioner>
    </Menu>
  );
};
