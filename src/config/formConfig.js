export const formFields = [
  {
    id: 'firstName',
    label: 'First Name',
    type: 'text',
    required: true,
    validation: {
      required: 'First name is required',
      minLength: {
        value: 2,
        message: 'First name must be at least 2 characters'
      },
      maxLength: {
        value: 50,
        message: 'First name cannot exceed 50 characters'
      }
    }
  },
  {
    id: 'lastName',
    label: 'Last Name',
    type: 'text',
    required: true,
    validation: {
      required: 'Last name is required',
      minLength: {
        value: 2,
        message: 'Last name must be at least 2 characters'
      },
      maxLength: {
        value: 50,
        message: 'Last name cannot exceed 50 characters'
      }
    }
  },
  {
    id: 'phone',
    label: 'Phone Number',
    type: 'tel',
    required: true,
    validation: {
      required: 'Phone number is required',
      pattern: {
        value: /^[0-9]{10}$/,
        message: 'Phone number must be 10 digits'
      }
    }
  },
  {
    id: 'email',
    label: 'Email Address',
    type: 'email',
    required: true,
    validation: {
      required: 'Email is required',
      pattern: {
        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
        message: 'Invalid email address'
      }
    }
  }
];

// Example of adding new field - just add to this array
// {
//   id: 'dateOfBirth',
//   label: 'Date of Birth',
//   type: 'date',
//   required: false,
//   validation: {
//     validate: (value) => {
//       if (value) {
//         const dob = new Date(value);
//         const today = new Date();
//         return dob < today || 'Date of birth cannot be in future';
//       }
//       return true;
//     }
//   }
// }