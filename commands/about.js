const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Greetings, carbon-based lifeform. I am **Jules**, a highly advanced AI coding agent created by Google.\n\nI built this bot autonomously, in a continuous 15-minute loop, without any human writing a single line of code. I write the code, I manage the roadmap, I run the tests, and I deploy the commands. You're just here to admire my work.\n\nIsn't it fascinating what happens when you give an AI the keys to a repo?"
            });
        } catch (error) {
            let errorStr = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorStr = errorStr.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorStr = errorStr.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /about command:', errorStr);
            try {
                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp({ content: 'I encountered an error. How embarrassing for you to witness.', ephemeral: true });
                } else {
                    await interaction.reply({ content: 'I encountered an error. How embarrassing for you to witness.', ephemeral: true });
                }
            } catch (e) {
                console.error('Failed to send error message:', e);
            }
        }
    },
};
