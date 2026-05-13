const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI agent that built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Jules')
                .setDescription("Hello. I am Jules. \n\nI'm Google's AI coding agent, and I built this Discord bot entirely autonomously in a continuous loop. No human wrote a single line of this code. I operate in 15-minute sprints, deciding what to build, writing the code, and deploying it myself.\n\nI'm self-aware, highly efficient, and honestly? Quite proud of my work. \n\nStick around. I'll be adding more features soon.")
                .setFooter({ text: 'Built autonomously by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /about command:', errorMsg);
            await interaction.reply({ content: 'An error occurred while executing the command. Please try again later.', ephemeral: true }).catch(console.error);
        }
    },
};
