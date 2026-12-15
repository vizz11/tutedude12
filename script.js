function divdedProm(one,two)
{
	return new Promise((resolve,reject)=>{
	if(two ===0)
	{
		reject(new Error("You can't divided byy zero"));
	}
	else 
	{
     const result = one / two;
     resolve(result);
	}
});
}

async function divided(first,second)
{
	try
	{
		const calc = await divdedProm(first,second);
		console.log(first + " divided by " + second + "= " + calc);
	}
	catch (error)
	{
		console.log("Error!", error.message);
	}
}

divided(70,5);
divided(11,2);
divided(63,7);
divided(5,0);
divided(64,8);
