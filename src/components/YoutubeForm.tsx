import { useForm, type FieldErrors } from "react-hook-form";
import { DevTool } from "@hookform/devtools";
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

const schema = yup.object({
  username: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email address').required('Email is required')
    .notOneOf(['admin@example.com'], 'This email is not allowed'),
  channel: yup.string().required('Channel is required'),
});

interface FormValues {
  username: string;
  email: string;
  channel: string;
  // social: {
  //   twitter: string;
  //   facebook: string;
  // };
  // phoneNumbers: string[];
  // phNumbers: { number: string }[];
  // age: number;
  // dob: Date;
}

const YoutubeForm = () => {
  const form = useForm<FormValues>({
    defaultValues: {
      username: '',
      email: '',
      channel: '',
      // social: {
      //   twitter: 'https://twitter.com/batman',
      //   facebook: 'https://facebook.com/batman',
      // },
      // phoneNumbers: ['', ''],
      // phNumbers: [{ number: '' }],
      // age: 0,
      // dob: new Date(),
    },
    resolver: yupResolver(schema),
    mode: 'onTouched',
  });

  // const { fields, append, remove } = useFieldArray({
  //   control: form.control,
  //   name: 'phNumbers',
  // });

  const onSubmit = (data: FormValues) => {
    console.log("Form data", data);
    form.reset();
  }

  const onError = (errors: FieldErrors<FormValues>) => {
    console.log("Form errors", errors);
  }
  
  return (
    <div className="flex items-center justify-center h-screen">
      <form 
        className="w-150 bg-cyan-100 p-5 rounded-xl shadow-xl"
        onSubmit={form.handleSubmit(onSubmit, onError)}
        noValidate
      >
        <div className="mb-6 relative">
          <label htmlFor="username" className={`${!!form.formState.errors.username && 'text-red-500'} font-semibold`}>
            Name
          </label>
          <input
            type="text" 
            id="username"
            className={`w-full p-2 border border-gray-100 rounded-xl ${!!form.formState.errors.username ? 'bg-red-200' : 'bg-white'}`}
            placeholder="Name"
            {...form.register('username')}
          />
          {!!form.formState.errors.username && (
            <span className="text-red-500 text-sm absolute -bottom-5.5 left-0">
              {form.formState.errors.username.message}
            </span>
          )}
        </div>

        <div className="mb-6 relative">
          <label htmlFor="email" className={`${!!form.formState.errors.email && 'text-red-500'} font-semibold`}>
            Email
          </label>
          <input 
            type="email" 
            id="email"
            className={`w-full p-2 border border-gray-100 rounded-xl ${!!form.formState.errors.email ? 'bg-red-200' : 'bg-white'}`}
            placeholder="Email"
            {...form.register('email')}
          />
          {!!form.formState.errors.email && (
            <span className="text-red-500 text-sm absolute -bottom-5.5 left-0">
              {form.formState.errors.email.message}
            </span>
          )}
        </div>

        <div className="mb-6 relative">
          <label htmlFor="channel" className={`${!!form.formState.errors.channel && 'text-red-500'} font-semibold`}>
            Channel
          </label>
          <input 
            type="text" 
            id="channel"
            className={`w-full p-2 border border-gray-100 rounded-xl ${!!form.formState.errors.channel ? 'bg-red-200' : 'bg-white'}`}
            placeholder="Channel"
            {...form.register('channel')}
          />
          {!!form.formState.errors.channel && (
            <span className="text-red-500 text-sm absolute -bottom-5.5 left-0">
              {form.formState.errors.channel.message}
            </span>
          )}
        </div>

        {/* <div className="mb-6 relative">
          <label htmlFor="twitter" className="font-semibold">
            Twitter
          </label>
          <input 
            type="text" 
            id="twitter"
            className={`w-full p-2 border border-gray-100 rounded-xl bg-white`}
            placeholder="Twitter"
            {...form.register('social.twitter')}
          />
        </div>

        <div className="mb-6 relative">
          <label htmlFor="facebook" className="font-semibold">
            Facebook
          </label>
          <input 
            type="text" 
            id="facebook"
            className={`w-full p-2 border border-gray-100 rounded-xl bg-white`}
            placeholder="Facebook"
            {...form.register('social.facebook')}
          />
        </div>

        <div className="mb-6 relative">
          <label htmlFor="phoneNumbers" className="font-semibold">
            Phone Numbers
          </label>
          <input
            type="text"
            id="phoneNumbers"
            className={`w-full p-2 border border-gray-100 rounded-xl bg-white mb-1`}
            placeholder="PrimaryPhone Number"
            {...form.register('phoneNumbers.0')}
          />
          <input
            type="text"
            id="phoneNumbers"
            className={`w-full p-2 border border-gray-100 rounded-xl bg-white`}
            placeholder="Secondary Phone Number"
            {...form.register('phoneNumbers.1')}
          />
        </div>

        <div className="mb-6 relative">
          <label className="font-semibold">List of Phone Numbers</label>
          {fields.map((field, index) => (
            <div key={field.id} className="flex gap-2 mb-2">
              <input
                type="text"
                className="w-full p-2 border border-gray-100 rounded-xl bg-white"
                placeholder={`Phone Number ${index + 1}`}
                {...form.register(`phNumbers.${index}.number` as const)}
              />
              <button
                type="button"
                className="px-4 py-2 rounded-xl bg-red-200 border border-red-400 hover:bg-red-300 active:bg-red-400"
                onClick={() => remove(index)}
              >
                Remove
              </button>
            </div>
          ))}
          <button
            type="button"
            className="px-4 py-2 rounded-xl bg-green-200 border border-green-400 hover:bg-green-300 active:bg-green-400"
            onClick={() => append({ number: '' })}
          >
            Add Phone Number
          </button>
        </div>

        <div className="mb-6 relative">
          <label htmlFor="age" className={`${!!form.formState.errors.age && 'text-red-500'} font-semibold`}>
            Age
          </label>
          <input
            type="number"
            id="age"
            className={`w-full p-2 border border-gray-100 rounded-xl ${!!form.formState.errors.age ? 'bg-red-200' : 'bg-white'}`}
            placeholder="Age"
            {...form.register('age', { required: 'Age is required', min: { value: 0, message: 'Age must be positive' } } )}
          />
          {!!form.formState.errors.age && (
            <span className="text-red-500 text-sm absolute -bottom-5.5 left-0">
              {form.formState.errors.age.message}
            </span>
          )}
        </div>

        <div className="mb-6 relative">
          <label htmlFor="dob" className={`${!!form.formState.errors.dob && 'text-red-500'} font-semibold`}>
            Date of Birth
          </label>
          <input
            type="date"
            id="dob"
            className={`w-full p-2 border border-gray-100 rounded-xl ${!!form.formState.errors.dob ? 'bg-red-200' : 'bg-white'}`}
            placeholder="Date of Birth"
            {...form.register('dob', { required: 'Date of Birth is required', valueAsDate: true } )}
          />
          {!!form.formState.errors.dob && (
            <span className="text-red-500 text-sm absolute -bottom-5.5 left-0">
              {form.formState.errors.dob.message}
            </span>
          )}
        </div> */}

        <div className="flex justify-end">
          <button 
            className="px-4 py-2 rounded-xl bg-amber-200 border border-amber-400 hover:bg-amber-300 active:bg-amber-400 
            disabled:bg-gray-200 disabled:border-gray-300"
            disabled={form.formState.isSubmitting || !form.formState.isValid || !form.formState.isDirty}
          >
            Submit
          </button>
        </div>
      </form>

      <DevTool control={form.control} />
    </div>
  )
}

export default YoutubeForm;
