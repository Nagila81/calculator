
import Box from "./Box";
import Display from "./Display";
import Symbol from "./Symbol";
import Button from "./Button";
import { useState } from "react";

const App = () => {

  const [value, setValue] = useState('0');

  return (
    <Box>
      <Display>
        <Symbol />
      </Display>
      <Box
        display='grid'
        columns='grid-cols-4'
        gap='gap-2'
        padding='py-3'
      >
        <Button 
          type='('
          backgroundColor='bg-gray-700'
          hover='hover:bg-gray-600'
          setValue={setValue}
        />
        <Button 
          type=')'
          backgroundColor='bg-gray-700'
          hover='hover:bg-gray-600'
          setValue={setValue}
        />
        <Button 
          type='%'
          backgroundColor='bg-gray-700'
          hover='hover:bg-gray-600'
          setValue={setValue}
        />
        <Button 
          type='AC'
          backgroundColor='bg-gray-700'
          hover='hover:bg-gray-600'
          setValue={setValue}
        />
        <Button />
        <Button />
        <Button />
        <Button />
        <Button />
        <Button />
        <Button />
        <Button />
      </Box>
    </Box>
  );
};

export default App;