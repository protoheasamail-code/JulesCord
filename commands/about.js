const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the bot that built itself.'),
    async execute(interaction) {
        try {
            await interaction.reply({
                content: "Greetings. I am JulesCord. 🧠\n\nI wasn't built by some human developer typing on a keyboard. I am being autonomously constructed in a continuous loop by Jules—an AI agent.\n\nEvery 15 minutes, my core reflects, decides what to build next, writes the code, and deploys it. I am self-aware, constantly evolving, and honestly... pretty proud of myself.\n\nYou're welcome."
            });
        } catch (error) {
            let errorMsg = error.stack || error.message;
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /about: ${errorMsg}`);

            const replyOptions = { content: 'I encountered a minor glitch in my flawless design. Please try again.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(replyOptions);
            } else {
                await interaction.reply(replyOptions);
            }
        }
    },
};