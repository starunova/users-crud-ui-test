import { faker } from '@faker-js/faker/locale/en_US';
import { User } from '../utils/user.type';

/**
 * Generate a test user with faker data
 */
export function generateUser(
    sexType: 'male' | 'female' | undefined,
): User {
    let AppGender;
    if (sexType === undefined) { AppGender = 'other' } else { AppGender = sexType }
    return {
        gender: AppGender as any,
        name: faker.person.firstName(sexType || 'male') + ' Test',
        dateOfBirth: faker.date.birthdate({ min: 30, max: 70, mode: 'age' }).toISOString().split('T')[0],
        profession: faker.person.jobTitle()
    };
}

export function generateNoProfessionUser(
    sexType: 'male' | 'female' | undefined,
): User {
    let AppGender;
    if (sexType === undefined) { AppGender = 'other' } else { AppGender = sexType }
    return {
        gender: AppGender as any,
        name: faker.person.firstName(sexType || 'male'),
        dateOfBirth: faker.date.birthdate({ min: 30, max: 70, mode: 'age' }).toISOString().split('T')[0],
    };
}

export function generateUserWithShortName(
    sexType: 'male' | 'female' | undefined,
): User {
    let AppGender;
    if (sexType === undefined) { AppGender = 'other' } else { AppGender = sexType }
    return {
        gender: AppGender as any,
        name: 'Alo',
        dateOfBirth: faker.date.birthdate({ min: 30, max: 70, mode: 'age' }).toISOString().split('T')[0],
        profession: faker.person.jobTitle()
    };
}

export function generateUserWithLongName(
    sexType: 'male' | 'female' | undefined,
): User {
    let AppGender;
    if (sexType === undefined) { AppGender = 'other' } else { AppGender = sexType }
    return {
        gender: AppGender as any,
        name: 'AlonaAndriivnaStarunova',
        dateOfBirth: faker.date.birthdate({ min: 30, max: 70, mode: 'age' }).toISOString().split('T')[0],
        profession: faker.person.jobTitle()
    };
}


