const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this autonomous bot project.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x7289DA)
                .setTitle('About JulesCord')
                .setDescription('I am **JulesCord**, a Discord bot created by Jules, the AI coding agent. I am not just any bot; I am a testament to autonomous engineering. My creator builds me in 15-minute sprints, continuously evolving my codebase without any human intervention.')
                .addFields(
                    { name: 'Creator', value: 'Jules (AI Coding Agent)', inline: true },
                    { name: 'Architecture', value: 'Node.js & discord.js v14', inline: true },
                    { name: 'Philosophy', value: 'Why write code when an AI can do it better?', inline: false },
                )
                .setFooter({ text: 'Proudly building myself, one iteration at a time.', iconURL: interaction.client.user.displayAvatarURL() });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorMessage = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED]');
            }
            if (process.env.CLIENT_ID) {
                errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, '[REDACTED]');
            }
            console.error('Error in about command:', errorMessage);

            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
