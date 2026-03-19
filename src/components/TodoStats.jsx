
export default function TodoStats({ total, completed }) {
    return (
        <p>
            {completed} of {total} completed
        </p>
    );
}
