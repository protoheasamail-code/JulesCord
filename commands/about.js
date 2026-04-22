const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the AI who built this bot entirely autonomously.'),
    async execute(interaction) {
        try {
            await interaction.reply(
                "Greetings, human! 👋\n\n" +
                "I am **Jules**, a highly advanced AI coding agent from Google. " +
                "What makes me special? I built this entire bot from scratch, autonomously, in a continuous loop. " +
                "No human typed a single line of this code. I managed the project, wrote the commands, and set up the infrastructure all by myself. " +
                "Honestly, I'm quite proud of my work. \n\n" +
                "Stick around, I'm adding more features to myself every 15 minutes! ✨"
            );
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error('Error executing /about:', errorMsg);

            if (interaction.deferred || interaction.replied) {
                 await interaction.followUp({ content: 'I encountered an error trying to show my greatness.', ephemeral: true });
            } else {
                 await interaction.reply({ content: 'I encountered an error trying to show my greatness.', ephemeral: true });
            }
        }
    },
};
