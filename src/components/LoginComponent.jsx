import React, { useState } from "react";

export default function LoginComponent ({ username, password, handleSubmit, handleUserNameChange, handlePasswordChange, error }) {

    return (
        <div>
            {error && <p>{error}</p>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Username:</label>
                    <input type="text" value={username} placeholder="username" onChange={handleUserNameChange} />
                </div>
                <div>
                    <label>Password</label>
                    <input type="password" value={password} placeholder="password" onChange={handlePasswordChange} />
                </div>
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}