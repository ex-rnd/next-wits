

export type BaseProps = {
    children?: React.ReactNode;
    className?: string;
};

export type ComponentProps<T> = BaseProps & T;
