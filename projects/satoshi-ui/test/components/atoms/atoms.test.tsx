import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import {
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  Container,
  Divider,
  DropdownItem,
  Icon,
  Input,
  Kbd,
  Logo,
  Progress,
  Radio,
  Skeleton,
  SocialIcon,
  Spinner,
  Switch,
  Textarea,
  Tooltip,
} from "@components/atoms";

describe("atoms", () => {
  it.each([
    ["Alert", <Alert>Notice</Alert>, "Notice"],
    ["Badge", <Badge>New</Badge>, "New"],
    ["Card", <Card>Content</Card>, "Content"],
    ["Kbd", <Kbd>Ctrl</Kbd>, "Ctrl"],
    ["Spinner", <Spinner ariaLabel="Loading" />, "Loading"],
  ])("renders %s with defaults", (_name, element, label) => {
    render(element);
    if (_name === "Spinner") {
      expect(screen.getByRole("status", { name: label })).toBeInTheDocument();
    } else {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
  });

  it("renders configured alert, badge and card variants", () => {
    render(
      <>
        <Alert className="sm:p-2" variant="success">
          Success
        </Alert>
        <Badge
          ariaLabel="Status"
          className="md:p-1"
          isOutlined
          size="lg"
          variant="warning"
        >
          Status
        </Badge>
        <Card className="lg:p-4" variant="primary">
          Card
        </Card>
      </>,
    );

    expect(screen.getByText("Success")).toHaveClass("alert-success", "sm:p-2");
    expect(screen.getByLabelText("Status")).toHaveClass(
      "badge-warning",
      "badge-lg",
      "badge-outline",
    );
    expect(screen.getByText("Card")).toHaveClass("bg-primary", "lg:p-4");
  });

  it("renders avatar image and initials branches", () => {
    const { rerender } = render(
      <Avatar alt="Ada" src="/ada.png" variant="primary" />,
    );
    expect(screen.getByAltText("Ada")).toHaveAttribute("src", "/ada.png");

    rerender(<Avatar initials="AD" className="md:m-2" />);
    expect(screen.getByText("AD").parentElement).toHaveClass(
      "avatar",
      "md:m-2",
    );
  });

  it("handles button enabled, loading and disabled states", () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <Button
        ariaLabel="Save"
        onClick={onClick}
        variant="accent"
        size="lg"
        isOutlined
        isFullWidth
      >
        Save
      </Button>,
    );

    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    expect(onClick).toHaveBeenCalledOnce();

    rerender(
      <Button isLoading type="submit">
        Working
      </Button>,
    );
    expect(screen.getByRole("button")).toBeDisabled();
    expect(screen.getByRole("button")).toHaveAttribute("aria-busy", "true");
    expect(screen.getByText("Working")).toHaveClass("sr-only");

    rerender(<Button disabled>Disabled</Button>);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("renders checkbox, radio and switch events", () => {
    const onCheckbox = vi.fn();
    const onRadio = vi.fn();
    const onSwitch = vi.fn();

    render(
      <>
        <Checkbox
          ariaLabel="Agree"
          isChecked
          onChange={onCheckbox}
          variant="primary"
          size="lg"
        />
        <Radio
          ariaLabel="Plan"
          name="plan"
          value="pro"
          onChange={onRadio}
          variant="accent"
          size="sm"
        />
        <Switch
          ariaLabel="Notifications"
          isChecked
          onChange={onSwitch}
          variant="primary"
          size="lg"
        />
      </>,
    );

    fireEvent.click(screen.getByRole("checkbox", { name: "Agree" }));
    fireEvent.click(screen.getByRole("radio", { name: "Plan" }));
    fireEvent.click(screen.getByRole("switch", { name: "Notifications" }));

    expect(onCheckbox).toHaveBeenCalledWith(false);
    expect(onRadio).toHaveBeenCalledWith("pro");
    expect(onSwitch).toHaveBeenCalledWith(false);
  });

  it("renders container semantics and divider orientations", () => {
    render(
      <>
        <Container
          as="section"
          id="content"
          maxWidth="lg"
          align="start"
          direction="column"
          gap="lg"
          padding="sm"
          sectionSpacing="spacious"
        >
          Content
        </Container>
        <Divider orientation="vertical">or</Divider>
      </>,
    );

    expect(document.querySelector("section")).toHaveAttribute("id", "content");
    expect(screen.getByRole("separator")).toHaveAttribute(
      "aria-orientation",
      "vertical",
    );
  });

  it("renders dropdown item with and without shortcuts", () => {
    const onSelect = vi.fn();
    const { rerender } = render(
      <DropdownItem
        item={{ id: "copy", label: "Copy", shortcut: "Ctrl+C" }}
        isSelected
        onSelect={onSelect}
        variant="primary"
      />,
    );

    fireEvent.click(screen.getByRole("option"));
    expect(onSelect).toHaveBeenCalledWith("copy");
    expect(screen.getByText("Ctrl+C")).toBeInTheDocument();

    rerender(<DropdownItem item={{ id: "paste", label: "Paste" }} />);
    expect(screen.queryByText("Ctrl+C")).not.toBeInTheDocument();
  });

  it("renders icon with and without a title", () => {
    const { container, rerender } = render(<Icon name="menu" size={24} />);
    expect(container.querySelector("svg")).toHaveAttribute(
      "aria-hidden",
      "true",
    );

    rerender(<Icon name="close" className="text-current" title="Close" />);
    expect(screen.getByTitle("Close")).toBeInTheDocument();
  });

  it("renders input, textarea and their change handlers", () => {
    const onInput = vi.fn();
    const onTextarea = vi.fn();

    render(
      <>
        <Input
          id="name"
          ariaLabel="Name"
          disabled
          required
          value="Ada"
          onChange={onInput}
          variant="primary"
          size="lg"
        />
        <Textarea
          ariaLabel="Notes"
          rows={4}
          value="Note"
          onChange={onTextarea}
          variant="primary"
          size="sm"
        />
      </>,
    );

    fireEvent.change(screen.getByLabelText("Name"), {
      target: { value: "Grace" },
    });
    fireEvent.change(screen.getByLabelText("Notes"), {
      target: { value: "Updated" },
    });

    expect(onInput).toHaveBeenCalledWith("Grace");
    expect(onTextarea).toHaveBeenCalledWith("Updated");
  });

  it("renders logo as an image, responsive logo and link", () => {
    const { rerender } = render(<Logo alt="Brand" src="/logo.svg" />);
    expect(screen.getByAltText("Brand")).toBeInTheDocument();

    rerender(
      <Logo alt="Brand" mobileSrc="/mobile.svg" src="/logo.svg" href="/" />,
    );
    expect(screen.getByRole("link", { name: "Brand" })).toHaveAttribute(
      "href",
      "/",
    );
    expect(screen.getAllByRole("img")).toHaveLength(1);
  });

  it("renders progress with explicit and default limits", () => {
    const { rerender } = render(
      <Progress ariaLabel="Upload" value={40} variant="success" />,
    );
    expect(screen.getByRole("progressbar", { name: "Upload" })).toHaveAttribute(
      "max",
      "100",
    );

    rerender(<Progress max={200} value={100} />);
    expect(screen.getByRole("progressbar")).toHaveAttribute("max", "200");
  });

  it("renders skeleton accessibility states", () => {
    const { rerender } = render(<Skeleton variant="circle" />);
    expect(screen.queryByRole("status")).not.toBeInTheDocument();

    rerender(<Skeleton ariaLabel="Loading content" variant="text" />);
    expect(
      screen.getByRole("status", { name: "Loading content" }),
    ).toHaveAttribute("aria-hidden", "false");
  });

  it("renders every social icon and a fallback", () => {
    const names = [
      "linkedin",
      "github",
      "instagram",
      "whatsapp",
      "x",
      "twitter",
      "facebook",
      "youtube",
      "tiktok",
    ];

    const { container, rerender } = render(
      <>
        {names.map((name) => (
          <SocialIcon key={name} name={name} size={20} />
        ))}
      </>,
    );
    expect(container.querySelectorAll("svg")).toHaveLength(names.length);

    rerender(<SocialIcon name="unknown" />);
    expect(container.querySelector(".hidden")).toBeInTheDocument();
  });

  it("renders tooltip placements", () => {
    const { rerender } = render(<Tooltip message="Help">Content</Tooltip>);
    expect(screen.getByText("Content")).toHaveClass("tooltip-top");

    for (const placement of ["bottom", "left", "right"] as const) {
      rerender(
        <Tooltip message="Help" placement={placement} variant="primary">
          Content
        </Tooltip>,
      );
      expect(screen.getByText("Content")).toHaveClass(`tooltip-${placement}`);
    }
  });
});
