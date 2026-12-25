export default function ConfirmDelete({ text, onYes, onNo }) {
    return (
        <div className="confirm">
            <p>Are you sure to delete "{text}" ?</p>
            <div>
                <button className="yes" onClick={onYes}>YES</button>
                <button className="no" onClick={onNo}>NO</button>
            </div>
        </div>
    );
}