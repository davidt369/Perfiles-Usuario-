import React, { useState, useEffect } from 'react';
import { IonList, IonSearchbar, IonSpinner, IonText } from '@ionic/react';
import { User } from '../../../../domain/user/entities/User';
import { GetAllUsers } from '../../../../domain/user/usecases/GetAllUsers';
import UserCard from '../../molecules/UserCard/UserCard';
import './UserList.css';

interface UserListProps {
  getAllUsersUseCase: GetAllUsers;
  onUserSelect: (user: User) => void;
}

const UserList: React.FC<UserListProps> = ({ getAllUsersUseCase, onUserSelect }) => {
  const [users, setUsers] = useState<User[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    filterUsers();
  }, [users, searchText]);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const usersData = await getAllUsersUseCase.execute();
      setUsers(usersData);
    } catch (error) {
      console.error('Error loading users:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterUsers = () => {
    if (!searchText.trim()) {
      setFilteredUsers(users);
      return;
    }

    const filtered = users.filter(user =>
      user.name.toLowerCase().includes(searchText.toLowerCase()) ||
      user.title.toLowerCase().includes(searchText.toLowerCase()) ||
      user.fieldOfWork.toLowerCase().includes(searchText.toLowerCase()) ||
      user.nationality.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredUsers(filtered);
  };

  if (loading) {
    return (
      <div className="user-list-loading">
        <IonSpinner name="crescent" />
        <IonText color="medium">
          <p>Cargando perfiles...</p>
        </IonText>
      </div>
    );
  }

  return (
    <div className="user-list">
      <IonSearchbar
        value={searchText}
        onIonInput={(e) => setSearchText(e.detail.value!)}
        placeholder="Buscar perfiles..."
        showClearButton="focus"
      />
      
      {filteredUsers.length === 0 ? (
        <div className="user-list-empty">
          <IonText color="medium">
            <p>No se encontraron perfiles</p>
          </IonText>
        </div>
      ) : (
        <IonList>
          {filteredUsers.map(user => (
            <UserCard
              key={user.id}
              user={user}
              onClick={() => onUserSelect(user)}
            />
          ))}
        </IonList>
      )}
    </div>
  );
};

export default UserList;
