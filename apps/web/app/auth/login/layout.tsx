export default function AuthLoginLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            <head>
                <title>로그인</title>
            </head>
            {children}
        </>
    );
}
