interface ValidateErrorProps {
    error: string;
}
export default function ValidateError({error}: ValidateErrorProps) {
    return (
        <p className="text-red-500 text-sm">{error}</p>
    )
}