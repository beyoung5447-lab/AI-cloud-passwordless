interface ChildCProps {
    propA?: string;
    propB?: string;
    propC?: string;

}
const ChildTs: React.FC<ChildCProps> = (props: ChildCProps) => {
    const { propA, propB, propC } = props;
    return (
        <div>
            {propA && <p> {propA}</p>}
            {propB && <p> {propB}</p>}
            {propC && <p>{propC}</p>}
        </div >
    )
}
export default ChildTs
