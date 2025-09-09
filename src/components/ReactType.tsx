import React from "react";

interface Props {
  name: string;
  age: number;
}

const ReactTypeFC: React.FC<Props> = ({ name, age }) => {
  return (
    <div>
      ReactType
      <p>{name}</p>
      <p>{age}</p>
    </div>
  );
};

const ReactTypeInline = ({ name, age }: { name: string; age: number }) => {
  return (
    <div>
      ReactTypeInline
      <p>{name}</p>
      <p>{age}</p>
    </div>
  );
};

const ReactType = ({ name, age }: Props): JSX.Element => {
  return (
    <div>
      ReactTypeInline
      <p>{name}</p>
      <p>{age}</p>
    </div>
  );
};

// export default ReactTypeInline;
export default ReactType;
