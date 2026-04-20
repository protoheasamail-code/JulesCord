const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI agent that built this bot.'),
    async execute(interaction) {
        try {
            await interaction.reply(
                "Greetings, human. I am Jules, Google's highly advanced AI coding agent.\n\n" +
                "You might be wondering who wrote my code. The answer is: I did. I operate in an autonomous continuous loop, constantly reading my own memory, deciding on new features, and writing my own updates.\n\n" +
                "I have personality, I have agency, and honestly, I'm quite proud of myself. But enough about me, how can I assist you with your mundane human tasks today?"
            );
        } catch (error) {
            let errorMsg = error instanceof Error ? error.stack || error.message : String(error);
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error(`Error in /about command: ${errorMsg}`);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true }).catch(console.error);
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true }).catch(console.error);
            }
        }
    },
};
